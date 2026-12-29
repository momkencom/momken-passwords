use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use momken_passwords_api::{router, AppState};
use sqlx::postgres::PgPoolOptions;
use tower::ServiceExt;

fn missing_database_url(required: bool) -> Option<String> {
    if required {
        panic!("DATABASE_URL is required when REQUIRE_DATABASE_URL=true");
    }

    eprintln!("DATABASE_URL is not set; skipping PostgreSQL integration test");
    None
}

fn database_url() -> Option<String> {
    let required = std::env::var("REQUIRE_DATABASE_URL").as_deref() == Ok("true");

    match std::env::var("DATABASE_URL") {
        Ok(url) => Some(url),
        Err(_) => missing_database_url(required),
    }
}

#[test]
#[should_panic(expected = "DATABASE_URL is required when REQUIRE_DATABASE_URL=true")]
fn missing_database_url_fails_when_required() {
    let _ = missing_database_url(true);
}

#[test]
fn missing_database_url_is_optional_for_local_runs() {
    assert!(missing_database_url(false).is_none());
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
