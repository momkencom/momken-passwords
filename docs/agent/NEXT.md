# Next Work Queue

1. **Close PostgreSQL CI.** Confirm the latest Rust run passes formatting, PostgreSQL-backed readiness integration tests, unit tests, and Clippy. Diagnose any failure from job logs before proceeding.
2. **Backend reproducibility.** Generate Cargo.lock with Cargo itself in a Rust-enabled environment, commit the generated lockfile, and document the supported Rust toolchain and dependency update policy. Do not hand-author the lockfile.
3. **API contracts and modular boundaries.** Define versioned API error envelopes, request IDs, configuration validation, and module boundaries before account or vault endpoints are added.
4. **PostgreSQL test hardening.** Make integration tests fail rather than silently skip when CI's DATABASE_URL is expected; retain a documented optional local skip or provide an explicit test mode.
5. **Web Vault accessibility.** Perform manual keyboard and screen-reader audit across Arabic RTL and English LTR, including reduced motion, zoom, and high-contrast behavior. Do not claim this audit has occurred until performed.
6. **Independent cryptographic review.** Engage a qualified external reviewer using docs/CRYPTO-REVIEW-PACKAGE.md. Obtain written findings before protocol freeze.
7. **Finalize cryptographic protocol.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, sharing, and cross-platform test vectors.
8. **Only after security approval:** implement encrypted local vault storage. Never persist plaintext credentials.
9. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
10. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
11. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval.
