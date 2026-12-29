mod config;
mod routes;
mod state;

pub use config::{Config, ConfigError};
pub use routes::router;
pub use state::AppState;

pub fn config_from_env() -> Result<Config, ConfigError> {
    Config::from_env()
}
