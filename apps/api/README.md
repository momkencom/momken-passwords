# Rust API

Minimal backend foundation for Momken Passwords.

## Current scope

Implemented routes:

- `GET /health/live` — process liveness; does not depend on PostgreSQL.
- `GET /health/ready` — database readiness; returns 503 unless the configured SQLx pool can acquire a connection.

No account, authentication, vault, credential, sync, recovery, or autofill endpoints exist yet. No vault data is stored. Schema migrations are intentionally not run at startup.

## Requirements

- Stable Rust toolchain
- PostgreSQL for running the service

## Run

From the repository root:

```bash
export DATABASE_URL='postgres://user:password@localhost:5432/momken_passwords'
export PORT=3001
export RUST_LOG=info
cargo run --manifest-path apps/api/Cargo.toml
```

Check health:

```bash
curl -i http://localhost:3001/health/live
curl -i http://localhost:3001/health/ready
```

## Verify

```bash
cargo fmt --manifest-path apps/api/Cargo.toml --all -- --check
cargo test --manifest-path apps/api/Cargo.toml --all-targets
cargo clippy --manifest-path apps/api/Cargo.toml --all-targets -- -D warnings
```

The GitHub Actions workflow runs formatting, unit tests, Clippy, and PostgreSQL-backed readiness integration tests against a disposable PostgreSQL 16 service. The integration tests use `DATABASE_URL`; without it they are skipped for local runs. Commit and review `Cargo.lock` before deploying or relying on reproducible production builds.

## Security notes

- Never put real credentials or vault payloads into logs, test fixtures, or issue reports.
- Do not expose this API publicly until TLS termination, origin policy, rate limits, authentication, authorization, and operational secrets handling have been reviewed.
- Do not add credential or vault endpoints before the data contract and cryptographic protocol are independently reviewed.
