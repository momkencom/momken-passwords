# Next Work Queue

1. **Close current Web CI.** Confirm the latest dialog keyboard-navigation and reduced-motion E2E tests pass on main.
2. **Backend reproducibility.** Generate and commit Cargo.lock; document the supported Rust toolchain and dependency update policy.
3. **PostgreSQL integration.** Add an isolated CI PostgreSQL service and test database connection readiness, pool failure, and startup behavior. Keep schema migrations disabled until a reviewed data model exists.
4. **API contracts and modular boundaries.** Define versioned API error envelopes, request IDs, configuration validation, and module boundaries before account or vault endpoints are added.
5. **Web Vault accessibility.** Perform manual keyboard and screen-reader audit across Arabic RTL and English LTR, including reduced motion, zoom, and high-contrast behavior. Do not claim this audit has occurred until performed.
6. **Independent cryptographic review.** Engage a qualified external reviewer using docs/CRYPTO-REVIEW-PACKAGE.md. Obtain written findings before protocol freeze.
7. **Finalize cryptographic protocol.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, sharing, and cross-platform test vectors.
8. **Only after security approval:** implement encrypted local vault storage. Never persist plaintext credentials.
9. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
10. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
11. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval.
