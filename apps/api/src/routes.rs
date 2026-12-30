use axum::{
    extract::{Extension, State},
    http::StatusCode,
    middleware,
    response::IntoResponse,
    routing::get,
    Json, Router,
};
use serde::Serialize;
use tower_http::trace::TraceLayer;
use uuid::Uuid;

use crate::{errors::ApiError, request_id::assign_request_id, AppState};

#[derive(Serialize)]
struct HealthResponse {
    status: &'static str,
}

pub fn router(state: AppState) -> Router {
    Router::new()
        .route("/health/live", get(liveness))
        .route("/health/ready", get(readiness))
        .fallback(not_found)
        .method_not_allowed_fallback(method_not_allowed)
        .layer(middleware::from_fn(assign_request_id))
        .layer(TraceLayer::new_for_http())
        .with_state(state)
}

async fn not_found(Extension(request_id): Extension<Uuid>) -> impl IntoResponse {
    ApiError::not_found().into_response(request_id)
}

async fn method_not_allowed(Extension(request_id): Extension<Uuid>) -> impl IntoResponse {
    ApiError::method_not_allowed().into_response(request_id)
}

async fn liveness() -> Json<HealthResponse> {
    Json(HealthResponse { status: "alive" })
}

async fn readiness(State(state): State<AppState>) -> impl IntoResponse {
    let ready = match state.database {
        Some(database) => database.acquire().await.is_ok(),
        None => false,
    };

    let status = if ready {
        StatusCode::OK
    } else {
        StatusCode::SERVICE_UNAVAILABLE
    };

    (
        status,
        Json(HealthResponse {
            status: if ready { "ready" } else { "not_ready" },
        }),
    )
}

#[cfg(test)]
mod tests {
    use axum::{
        body::{to_bytes, Body},
        http::{Request, StatusCode},
        middleware,
        routing::post,
        Json, Router,
    };
    use tower::ServiceExt;

    use crate::{extractors::ApiJson, request_id::assign_request_id, router, AppState};

    async fn echo_json(ApiJson(payload): ApiJson<serde_json::Value>) -> Json<serde_json::Value> {
        Json(payload)
    }

    fn json_test_router() -> Router {
        Router::new()
            .route("/json", post(echo_json))
            .layer(middleware::from_fn(assign_request_id))
    }

    async fn assert_validation_envelope(response: axum::response::Response) {
        assert_eq!(response.status(), StatusCode::BAD_REQUEST);

        let header_id = response
            .headers()
            .get("x-request-id")
            .expect("request id response header")
            .to_str()
            .unwrap()
            .to_owned();
        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();

        assert_eq!(json["api_version"], "v1");
        assert_eq!(json["error"]["code"], "VALIDATION_ERROR");
        assert_eq!(json["error"]["message"], "The JSON request body is invalid");
        assert_eq!(json["error"]["request_id"], header_id);
    }

    #[tokio::test]
    async fn malformed_json_uses_the_versioned_validation_envelope() {
        let response = json_test_router()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/json")
                    .header("content-type", "application/json")
                    .body(Body::from("{"))
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_validation_envelope(response).await;
    }

    #[tokio::test]
    async fn unsupported_content_type_uses_the_versioned_validation_envelope() {
        let response = json_test_router()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/json")
                    .header("content-type", "text/plain")
                    .body(Body::from("{\"valid\":true}"))
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_validation_envelope(response).await;
    }

    #[tokio::test]
    async fn missing_json_body_uses_the_versioned_validation_envelope() {
        let response = json_test_router()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/json")
                    .header("content-type", "application/json")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_validation_envelope(response).await;
    }

    #[tokio::test]
    async fn valid_json_is_extracted_without_changing_the_payload() {
        let response = json_test_router()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/json")
                    .header("content-type", "application/json")
                    .body(Body::from("{\"valid\":true}"))
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(json, serde_json::json!({"valid": true}));
    }

    #[tokio::test]
    async fn liveness_is_available_without_database() {
        let response = router(AppState::without_database())
            .oneshot(
                Request::builder()
                    .uri("/health/live")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
    }

    #[tokio::test]
    async fn readiness_fails_closed_without_database() {
        let response = router(AppState::without_database())
            .oneshot(
                Request::builder()
                    .uri("/health/ready")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::SERVICE_UNAVAILABLE);
    }

    #[tokio::test]
    async fn every_response_has_a_server_generated_request_id() {
        let response = router(AppState::without_database())
            .oneshot(
                Request::builder()
                    .uri("/health/live")
                    .header("x-request-id", "client-controlled")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        let request_id = response
            .headers()
            .get("x-request-id")
            .expect("request id response header")
            .to_str()
            .unwrap();

        assert_ne!(request_id, "client-controlled");
        assert!(uuid::Uuid::parse_str(request_id).is_ok());
    }

    #[tokio::test]
    async fn unknown_routes_return_versioned_error_envelope_with_request_id() {
        let response = router(AppState::without_database())
            .oneshot(
                Request::builder()
                    .uri("/missing")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::NOT_FOUND);
        let header_id = response
            .headers()
            .get("x-request-id")
            .unwrap()
            .to_str()
            .unwrap()
            .to_owned();
        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();

        assert_eq!(json["api_version"], "v1");
        assert_eq!(json["error"]["code"], "NOT_FOUND");
        assert_eq!(json["error"]["request_id"], header_id);
    }

    #[tokio::test]
    async fn unsupported_methods_return_versioned_error_envelope() {
        let response = router(AppState::without_database())
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/health/live")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::METHOD_NOT_ALLOWED);
        let header_id = response
            .headers()
            .get("x-request-id")
            .unwrap()
            .to_str()
            .unwrap()
            .to_owned();
        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();

        assert_eq!(json["api_version"], "v1");
        assert_eq!(json["error"]["code"], "METHOD_NOT_ALLOWED");
        assert_eq!(json["error"]["request_id"], header_id);
    }

    #[tokio::test]
    async fn unknown_routes_return_not_found() {
        let response = router(AppState::without_database())
            .oneshot(
                Request::builder()
                    .uri("/not-a-route")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::NOT_FOUND);
    }
}
