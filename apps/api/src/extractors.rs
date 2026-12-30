use axum::{
    extract::{rejection::JsonRejection, FromRequest, Json, Request},
    response::Response,
};
use serde::de::DeserializeOwned;
use uuid::Uuid;

use crate::errors::ApiError;

/// JSON request extractor that normalizes client input failures into the API v1 error envelope.
pub struct ApiJson<T>(pub T);

impl<S, T> FromRequest<S> for ApiJson<T>
where
    S: Send + Sync,
    T: DeserializeOwned,
{
    type Rejection = Response;

    async fn from_request(request: Request, state: &S) -> Result<Self, Self::Rejection> {
        let request_id = request
            .extensions()
            .get::<Uuid>()
            .copied()
            .unwrap_or_else(Uuid::new_v4);

        let Json(payload) = Json::<T>::from_request(request, state)
            .await
            .map_err(|rejection| {
                json_rejection_to_api_error(rejection).into_response(request_id)
            })?;

        Ok(Self(payload))
    }
}

fn json_rejection_to_api_error(rejection: JsonRejection) -> ApiError {
    match rejection {
        JsonRejection::JsonDataError(_)
        | JsonRejection::JsonSyntaxError(_)
        | JsonRejection::MissingJsonContentType(_) => {
            ApiError::validation("The JSON request body is invalid")
        }
        JsonRejection::BytesRejection(_) => ApiError::internal(),
        _ => ApiError::internal(),
    }
}
