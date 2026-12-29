# Next Work Queue

1. **Run the lockfile workflow.** Manually dispatch `.github/workflows/rust-lockfile.yml`, verify Cargo generated `apps/api/Cargo.lock`, and confirm the resulting Rust API CI run passes. The workflow is committed but has not yet been executed.
2. **PostgreSQL test hardening — complete.** CI now sets `REQUIRE_DATABASE_URL=true`; missing `DATABASE_URL` fails the integration test job, while local runs retain an optional skip mode. Latest run passed.
3. **API contract expansion.** Add structured envelopes for validation and internal errors only when real API handlers are introduced; preserve the no-sensitive-details rule and request ID correlation.
4. **Web Vault accessibility.** Perform manual keyboard and screen-reader audit across Arabic RTL and English LTR, including reduced motion, zoom, and high-contrast behavior. Do not claim this audit has occurred until performed.
5. **Independent cryptographic review.** Engage a qualified external reviewer using docs/CRYPTO-REVIEW-PACKAGE.md. Obtain written findings before protocol freeze.
6. **Finalize cryptographic protocol.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, sharing, and cross-platform test vectors.
7. **Only after security approval:** implement encrypted local vault storage. Never persist plaintext credentials.
8. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
9. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
10. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval.
