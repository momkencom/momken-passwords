# ADR-0002: Rust API foundation

- Status: Accepted for the initial backend foundation; subject to implementation review.
- Date: 2026-12-29

## Context

The product architecture selects a Rust modular monolith and PostgreSQL. The repository currently contains only a Next.js in-memory web preview. Backend work must not imply that vault encryption, identity, sync, or credential storage are ready.

## Decision

- Use Axum 0.8 for the HTTP boundary.
- Use Tokio for the async runtime and SQLx 0.8 with PostgreSQL for database connectivity.
- Keep the first API slice intentionally small: liveness and database readiness endpoints only.
- Require DATABASE_URL at process startup; readiness checks that the configured pool can acquire a connection.
- Expose no vault, account, session, device, or credential endpoints until their contracts and security controls are reviewed.
- Do not run schema migrations automatically at application startup. Migration ownership and rollback policy must be defined before the first schema is added.
- Keep request tracing, but never log request bodies, authorization headers, passwords, vault payloads, or key material.

## Consequences

- API process startup fails closed if database configuration or connection is unavailable.
- Liveness is independent of database availability; readiness reflects database connectivity.
- Unit tests exercise routing and health semantics without requiring a live PostgreSQL instance.
- The crate is a foundation only. It does not implement authentication, authorization, encryption, persistence, sync, or autofill.

## Verification

The Rust CI workflow runs formatting, unit tests, and Clippy. A committed Cargo.lock and PostgreSQL integration tests are required before production deployment.
