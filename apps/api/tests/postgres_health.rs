use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use momken_passwords_api::{router, AppState};
use sqlx::postgres::PgPoolOptions;
use tower::ServiceExt;

fn database_url() -> Option<String> {
    match std::env::var("DATABASE_URL") {
        Ok(url) => Some(url),
        Err(_) => {
            eprintln!("DATABASE_URL is not set; skipping PostgreSQL integration test");
            None
        }
    }
}

#[tokio::test]
async fn readiness_reports_ready_when_postgres_accepts_connections() {
    let Some(database_url) = database_url() else {
        return;
    };
    let pool = PgPoolOptions::new()
        .max_connections(1)
        .connect(&database_url)
        .await
        .expect("PostgreSQL test service must accept connections");

    let response = router(AppState::with_database(pool))
        .oneshot(
            Request::builder()
                .uri("/health/ready")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();

    assert_eq!(response.status(), StatusCode::OK);
}

#[tokio::test]
async fn readiness_reports_unavailable_when_pool_is_closed() {
    let Some(database_url) = database_url() else {
        return;
    };
    let pool = PgPoolOptions::new()
        .max_connections(1)
        .connect(&database_url)
        .await
        .expect("PostgreSQL test service must accept connections");
    pool.close().await;

    let response = router(AppState::with_database(pool))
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
