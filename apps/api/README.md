# Rust API

Minimal backend foundation for Momken Passwords.

## Current scope

Implemented routes:

- `GET /health/live` — process liveness; does not depend on PostgreSQL.
- `GET /health/ready` — database readiness; returns 503 unless the configured SQLx pool can acquire a connection.

The HTTP layer provides isolated request-ID middleware, a reusable `ApiError` module with versioned JSON mappings, and an `ApiJson<T>` request extractor. JSON handlers must use `ApiJson<T>` so malformed JSON, empty bodies, and missing/unsupported JSON content types return the stable HTTP 400 `VALIDATION_ERROR` envelope. Body buffering failures and unknown extractor rejections return a generic HTTP 500 envelope. The request ID is preserved in both the response header and error body. Never expose submitted values or parser internals in validation messages.

See [API Contract Foundation](../../docs/API-CONTRACTS.md).

No account, authentication, vault, credential, sync, recovery, or autofill endpoints exist yet. No vault data is stored. Schema migrations are intentionally not run at startup.

## Requirements

- Stable Rust toolchain
- PostgreSQL for running the service

## Configuration

- `DATABASE_URL` is required and must be a PostgreSQL URL containing a host and database name.
- `PORT` is optional; it defaults to `3001` and must be between 1 and 65535.
- `RUST_LOG` is optional; it defaults to `info` and must be a valid tracing-subscriber filter.

Invalid configuration stops startup. The database URL is not echoed in validation errors. The connection pool is limited to 10 connections with a 5-second acquire timeout.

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
cargo test --manifest-path apps/api/Cargo.toml --locked --all-targets
cargo clippy --manifest-path apps/api/Cargo.toml --locked --all-targets -- -D warnings
```

The GitHub Actions workflow runs formatting, unit tests, Clippy, and PostgreSQL-backed readiness integration tests against a disposable PostgreSQL 16 service. The integration tests use `DATABASE_URL`. CI sets `REQUIRE_DATABASE_URL=true`, so a missing database URL fails the test job instead of silently skipping coverage; local runs may omit the variable and skip the PostgreSQL-only cases.

A manually dispatched **Generate Rust API lockfile** workflow runs Cargo's own lockfile generator, verifies dependency resolution with `cargo check --locked`, and commits `apps/api/Cargo.lock` to `main` only when the generated file changes. Do not hand-edit the lockfile.

## Security notes

- Never put real credentials or vault payloads into logs, test fixtures, or issue reports.
- Do not expose this API publicly until TLS termination, origin policy, rate limits, authentication, authorization, and operational secrets handling have been reviewed.
- Do not add credential or vault endpoints before the data contract and cryptographic protocol are independently reviewed.
