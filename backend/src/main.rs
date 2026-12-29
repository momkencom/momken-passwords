use tokio::net::TcpListener;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let address = std::env::var("APP_BIND_ADDRESS")
        .unwrap_or_else(|_| "0.0.0.0:8080".to_owned());
    let listener = TcpListener::bind(&address).await?;
    println!("Momken Passwords API listening on {address}");
    axum::serve(listener, momken_passwords_api::app()).await?;
    Ok(())
}
