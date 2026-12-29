# Agent Status

Updated: 2026-12-29

## Repository
- Repository: https://github.com/momkencom/momken-passwords
- Active branch: main
- Latest observed main commit before this status update: `8da006cf93f4eab8cc273b05c769185ec68a16ba`
- Source changes are made through GitHub; no local Rust toolchain is available in this execution environment.

## Delivered
- Public repository and initial product, design, roadmap, and threat-model documents.
- Next.js Web Vault preview with Arabic RTL / English LTR, responsive navigation, category filtering, search, in-memory demo-item create/edit/delete, native dialogs, Security Center / Devices / Settings panels, and local light/dark settings.
- Client-side password generator using browser crypto.getRandomValues, rejection sampling, required character-group coverage, and Fisher–Yates shuffle.
- Keyboard skip-navigation, focusable main content target, and correct aria-current state for active navigation.
- Native-dialog initial focus, Escape/cancel focus restoration, keyboard traversal regression coverage, and reduced-motion support.
- Rust API foundation under apps/api using Axum 0.8, Tokio, SQLx 0.8 / PostgreSQL, and request tracing.
- API liveness and readiness endpoints only. Startup requires validated DATABASE_URL; PORT and RUST_LOG are parsed and validated before opening the listener.
- PostgreSQL pool configured with a 10-connection cap and 5-second acquire timeout.
- Server-generated UUID v4 request IDs returned in X-Request-ID; client-supplied IDs are overwritten.
- Versioned JSON error envelopes for 404 unknown paths and 405 unsupported methods. Error-body request IDs match response headers.
- Unit tests for request IDs, 404/405 envelope shape, and startup configuration validation.
- PostgreSQL integration tests now fail on missing DATABASE_URL when REQUIRE_DATABASE_URL=true; local runs retain an optional skip mode.
- Rust CI provisions a disposable PostgreSQL 16 service with an authenticated health probe and explicitly requires the database URL.
- Added a manually dispatched lockfile workflow that runs Cargo's generator, validates dependency resolution with cargo check --locked, and commits the generated lockfile to main only when changed. This workflow has not yet been dispatched.

## Verification evidence
- **API contract foundation CI passed** on commit `b6ceedbe28fe4d29a3ea2f2a11bcffe07cb73b19`: Rust formatting, Rust tests (including PostgreSQL integration tests), and Clippy all succeeded:
  https://github.com/momkencom/momken-passwords/actions/runs/52580228424
- Web CI also passed on that commit: Node tests, Next.js production build, and Playwright E2E:
  https://github.com/momkencom/momken-passwords/actions/runs/52580228389
- **PostgreSQL missing-URL hardening CI passed** on the latest API commit: formatting, all Rust tests (including PostgreSQL-backed integration tests and the required-URL guard), and Clippy succeeded:
  https://github.com/momkencom/momken-passwords/actions/runs/52580509196
- Web CI passed on the same commit: Node tests, Next.js production build, and Playwright E2E:
  https://github.com/momkencom/momken-passwords/actions/runs/52580509005
- No committed Cargo.lock exists yet. No manual screen-reader audit, native mobile build, penetration test, or independent cryptographic review has been completed.

## Security boundary
The Web Vault still holds sample metadata in page memory only. There is no real credential storage, persistence, backend account/auth, authorization, sync, encryption, autofill, or production backend. The Rust API exposes health endpoints and transport/configuration foundations only. Do not enter real credentials. The cryptographic protocol remains a proposal.
