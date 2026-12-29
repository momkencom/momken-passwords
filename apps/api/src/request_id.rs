use axum::{
    extract::Request,
    http::HeaderValue,
    middleware::Next,
    response::Response,
};
use uuid::Uuid;

pub(crate) async fn assign_request_id(mut request: Request, next: Next) -> Response {
    let request_id = Uuid::new_v4();
    request.extensions_mut().insert(request_id);

    let mut response = next.run(request).await;
    let request_id_value = request_id.to_string();
    let value = HeaderValue::from_bytes(request_id_value.as_bytes())
        .expect("a UUID is always a valid HTTP header value");
    response.headers_mut().insert("x-request-id", value);
    response
}
