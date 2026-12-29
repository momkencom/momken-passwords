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
        assert!(validate_database_url(
            "postgres://momken:example@localhost:5432/momken_passwords"
        )
        .is_ok());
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
