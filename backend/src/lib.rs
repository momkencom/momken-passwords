use axum::{Json, Router, extract::State, http::StatusCode, routing::get};
use serde::Serialize;
use sqlx::PgPool;

#[derive(Clone, Default)]
pub struct AppState {
    database: Option<PgPool>,
}

impl AppState {
    pub fn without_database() -> Self {
        Self::default()
    }

    pub fn with_database(database: PgPool) -> Self {
        Self {
            database: Some(database),
        }
    }
}

#[derive(Serialize)]
struct HealthResponse {
    status: &'static str,
    reason: Option<&'static str>,
}

pub fn app(state: AppState) -> Router {
    Router::new()
        .route("/health/live", get(liveness))
        .route("/health/ready", get(readiness))
        .with_state(state)
}

async fn liveness() -> Json<HealthResponse> {
    Json(HealthResponse {
        status: "ok",
        reason: None,
    })
}

async fn readiness(
    State(state): State<AppState>,
) -> (StatusCode, Json<HealthResponse>) {
    let Some(database) = state.database else {
        return (
            StatusCode::SERVICE_UNAVAILABLE,
            Json(HealthResponse {
                status: "not_ready",
                reason: Some("database_not_configured"),
            }),
        );
    };

    match sqlx::query("SELECT 1").execute(&database).await {
        Ok(_) => (
            StatusCode::OK,
            Json(HealthResponse {
                status: "ready",
                reason: None,
            }),
        ),
        Err(_) => (
            StatusCode::SERVICE_UNAVAILABLE,
            Json(HealthResponse {
                status: "not_ready",
                reason: Some("database_unavailable"),
            }),
        ),
    }
}

#[cfg(test)]
mod tests {
    use super::{AppState, app};
    use axum::{
        body::Body,
        http::{Request, StatusCode},
    };
    use http_body_util::BodyExt;
    use sqlx::postgres::PgPoolOptions;
    use tower::ServiceExt;

    #[tokio::test]
    async fn liveness_reports_process_health() {
        let response = app(AppState::without_database())
            .oneshot(Request::get("/health/live").body(Body::empty()).unwrap())
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        let body = response.into_body().collect().await.unwrap().to_bytes();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(json["status"], "ok");
        assert!(json["reason"].is_null());
    }

    #[tokio::test]
    async fn readiness_fails_closed_without_database_configuration() {
        let response = app(AppState::without_database())
            .oneshot(Request::get("/health/ready").body(Body::empty()).unwrap())
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::SERVICE_UNAVAILABLE);
        let body = response.into_body().collect().await.unwrap().to_bytes();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(json["status"], "not_ready");
        assert_eq!(json["reason"], "database_not_configured");
    }

    #[tokio::test]
    async fn readiness_checks_a_real_postgres_connection_when_configured() {
        let Ok(database_url) = std::env::var("TEST_DATABASE_URL") else {
            return;
        };
        let database = PgPoolOptions::new()
            .max_connections(1)
            .connect(&database_url)
            .await
            .unwrap();
        let response = app(AppState::with_database(database))
            .oneshot(Request::get("/health/ready").body(Body::empty()).unwrap())
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        let body = response.into_body().collect().await.unwrap().to_bytes();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(json["status"], "ready");
        assert!(json["reason"].is_null());
    }

    #[tokio::test]
    async fn unknown_routes_return_not_found() {
        let response = app(AppState::without_database())
            .oneshot(Request::get("/unknown").body(Body::empty()).unwrap())
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::NOT_FOUND);
    }
}
