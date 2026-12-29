use sqlx::PgPool;

#[derive(Clone, Default)]
pub struct AppState {
    pub(crate) database: Option<PgPool>,
}

impl AppState {
    pub fn with_database(database: PgPool) -> Self {
        Self {
            database: Some(database),
        }
    }

    #[cfg(test)]
    pub(crate) fn without_database() -> Self {
        Self { database: None }
    }
}
