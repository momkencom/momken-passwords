use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) enum ApiError {
    NotFound,
    MethodNotAllowed,
    Validation(String),
    Internal,
}

#[derive(Serialize)]
struct ErrorEnvelope {
    api_version: &'static str,
    error: ErrorDetails,
}

#[derive(Serialize)]
struct ErrorDetails {
    code: &'static str,
    message: String,
    request_id: String,
}

impl ApiError {
    pub(crate) fn not_found() -> Self {
        Self::NotFound
    }

    pub(crate) fn method_not_allowed() -> Self {
        Self::MethodNotAllowed
    }

    pub(crate) fn validation(message: impl Into<String>) -> Self {
        Self::Validation(message.into())
    }

    pub(crate) fn internal() -> Self {
        Self::Internal
    }

    pub(crate) fn into_response(self, request_id: Uuid) -> Response {
        let (status, code, message) = match self {
            Self::NotFound => (
                StatusCode::NOT_FOUND,
                "NOT_FOUND",
                "The requested resource was not found".to_owned(),
            ),
            Self::MethodNotAllowed => (
                StatusCode::METHOD_NOT_ALLOWED,
                "METHOD_NOT_ALLOWED",
                "The HTTP method is not supported for this resource".to_owned(),
            ),
            Self::Validation(message) => (
                StatusCode::BAD_REQUEST,
                "VALIDATION_ERROR",
                message,
            ),
            Self::Internal => (
                StatusCode::INTERNAL_SERVER_ERROR,
                "INTERNAL_ERROR",
                "An unexpected error occurred".to_owned(),
            ),
        };

        (
            status,
            Json(ErrorEnvelope {
                api_version: "v1",
                error: ErrorDetails {
                    code,
                    message,
                    request_id: request_id.to_string(),
                },
            }),
        )
            .into_response()
    }
}

#[cfg(test)]
mod tests {
    use axum::{
        body::to_bytes,
        http::StatusCode,
        response::IntoResponse,
    };
    use uuid::Uuid;

    use super::ApiError;

    async fn response_json(response: axum::response::Response) -> (StatusCode, serde_json::Value) {
        let status = response.status();
        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        (status, serde_json::from_slice(&body).unwrap())
    }

    #[tokio::test]
    async fn validation_errors_map_to_bad_request_and_versioned_envelope() {
        let request_id = Uuid::new_v4();
        let response = ApiError::validation("A required field is missing")
            .into_response(request_id);

        let (status, json) = response_json(response).await;

        assert_eq!(status, StatusCode::BAD_REQUEST);
        assert_eq!(json["api_version"], "v1");
        assert_eq!(json["error"]["code"], "VALIDATION_ERROR");
        assert_eq!(json["error"]["message"], "A required field is missing");
        assert_eq!(json["error"]["request_id"], request_id.to_string());
    }

    #[tokio::test]
    async fn internal_errors_hide_implementation_details() {
        let request_id = Uuid::new_v4();
        let response = ApiError::internal().into_response(request_id);

        let (status, json) = response_json(response).await;

        assert_eq!(status, StatusCode::INTERNAL_SERVER_ERROR);
        assert_eq!(json["api_version"], "v1");
        assert_eq!(json["error"]["code"], "INTERNAL_ERROR");
        assert_eq!(json["error"]["message"], "An unexpected error occurred");
        assert_eq!(json["error"]["request_id"], request_id.to_string());
    }

    #[tokio::test]
    async fn not_found_and_method_not_allowed_keep_existing_contract_codes() {
        let not_found_id = Uuid::new_v4();
        let method_id = Uuid::new_v4();

        let (not_found_status, not_found) =
            response_json(ApiError::not_found().into_response(not_found_id)).await;
        let (method_status, method) =
            response_json(ApiError::method_not_allowed().into_response(method_id)).await;

        assert_eq!(not_found_status, StatusCode::NOT_FOUND);
        assert_eq!(not_found["error"]["code"], "NOT_FOUND");
        assert_eq!(not_found["error"]["request_id"], not_found_id.to_string());

        assert_eq!(method_status, StatusCode::METHOD_NOT_ALLOWED);
        assert_eq!(method["error"]["code"], "METHOD_NOT_ALLOWED");
        assert_eq!(method["error"]["request_id"], method_id.to_string());
    }
}
