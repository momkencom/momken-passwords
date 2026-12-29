use std::{env, error::Error, fmt};

#[derive(Debug, Clone)]
pub struct Config {
    pub database_url: String,
    pub port: u16,
    pub log_filter: String,
}

#[derive(Debug, PartialEq, Eq)]
pub struct ConfigError(&'static str);

impl fmt::Display for ConfigError {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter.write_str(self.0)
    }
}

impl Error for ConfigError {}

impl Config {
    pub fn from_env() -> Result<Self, ConfigError> {
        let database_url =
            env::var("DATABASE_URL").map_err(|_| ConfigError("DATABASE_URL must be configured"))?;
        validate_database_url(&database_url)?;

        let port = match env::var("PORT") {
            Ok(value) => parse_port(&value)?,
            Err(env::VarError::NotPresent) => 3001,
            Err(env::VarError::NotUnicode(_)) => {
                return Err(ConfigError("PORT must be valid UTF-8"));
            }
        };

        let log_filter = match env::var("RUST_LOG") {
            Ok(value) => value,
            Err(env::VarError::NotPresent) => "info".to_owned(),
            Err(env::VarError::NotUnicode(_)) => {
                return Err(ConfigError("RUST_LOG must be valid UTF-8"));
            }
        };

        tracing_subscriber::EnvFilter::try_new(&log_filter)
            .map_err(|_| ConfigError("RUST_LOG contains an invalid filter"))?;

        Ok(Self {
            database_url,
            port,
            log_filter,
        })
    }
}

fn parse_port(value: &str) -> Result<u16, ConfigError> {
    let port = value
        .parse::<u16>()
        .map_err(|_| ConfigError("PORT must be an integer between 1 and 65535"))?;

    if port == 0 {
        return Err(ConfigError("PORT must be an integer between 1 and 65535"));
    }

    Ok(port)
}

fn validate_database_url(value: &str) -> Result<(), ConfigError> {
    let (scheme, remainder) = value
        .split_once("://")
        .ok_or(ConfigError("DATABASE_URL must be a PostgreSQL URL"))?;

    if !matches!(scheme, "postgres" | "postgresql") || value.chars().any(char::is_whitespace) {
        return Err(ConfigError("DATABASE_URL must be a valid PostgreSQL URL"));
    }

    let (authority, database_and_query) = remainder
        .split_once('/')
        .ok_or(ConfigError("DATABASE_URL must include a database name"))?;
    let host = authority.rsplit('@').next().unwrap_or_default();
    let database = database_and_query.split('?').next().unwrap_or_default();

    if host.is_empty() || database.is_empty() {
        return Err(ConfigError(
            "DATABASE_URL must include a host and database name",
        ));
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::{parse_port, validate_database_url};

    #[test]
    fn accepts_a_valid_nonzero_port() {
        assert_eq!(parse_port("3001").unwrap(), 3001);
    }

    #[test]
    fn rejects_zero_port() {
        assert!(parse_port("0").is_err());
    }

    #[test]
    fn rejects_out_of_range_port() {
        assert!(parse_port("65536").is_err());
    }

    #[test]
    fn rejects_non_numeric_port() {
        assert!(parse_port("not-a-port").is_err());
    }

    #[test]
    fn accepts_postgres_database_urls() {
        assert!(
            validate_database_url("postgres://momken:example@localhost:5432/momken_passwords")
                .is_ok()
        );
        assert!(validate_database_url(
            "postgresql://momken:example@localhost:5432/momken_passwords"
        )
        .is_ok());
    }

    #[test]
    fn rejects_unsupported_database_schemes() {
        assert!(validate_database_url("sqlite://local.db").is_err());
    }

    #[test]
    fn rejects_incomplete_database_urls() {
        assert!(validate_database_url("postgres://").is_err());
        assert!(validate_database_url("postgres://localhost:5432").is_err());
    }
}
