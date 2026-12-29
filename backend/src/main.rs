use sqlx::postgres::PgPoolOptions;
use tokio::net::TcpListener;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let address = std::env::var("APP_BIND_ADDRESS").unwrap_or_else(|_| "0.0.0.0:8080".to_owned());
    let database = match std::env::var("DATABASE_URL") {
        Ok(database_url) => Some(
            PgPoolOptions::new()
                .max_connections(10)
                .connect(&database_url)
                .await?,
        ),
        Err(_) => None,
    };
    let state = match database {
        Some(pool) => momken_passwords_api::AppState::with_database(pool),
        None => momken_passwords_api::AppState::without_database(),
    };
    let listener = TcpListener::bind(&address).await?;
    println!("Momken Passwords API listening on {address}");
    axum::serve(listener, momken_passwords_api::app(state)).await?;
    Ok(())
}
