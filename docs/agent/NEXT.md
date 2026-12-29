# Next Work Queue

1. Verify latest Web Vault CI. Confirm the corrected native-dialog focus-wrap test and reduced-motion regression test pass on the latest main head.
2. Complete Web Vault accessibility verification. Manual keyboard and screen-reader audit across Arabic RTL and English LTR, including dialogs, zoom, and high contrast; do not claim completion until performed.
3. PostgreSQL foundation. Add SQLx PgPool, environment-driven connection configuration, migrations, readiness checks, and integration tests using a disposable PostgreSQL service in CI. Do not add credential-bearing account flows before the schema and security review.
4. Identity data contracts. Define account/session/device contracts and threat boundaries; WebAuthn implementation follows after origins, RP IDs, challenge lifecycle, rate limits, and recovery constraints are reviewed.
5. Independent cryptographic review. Engage a qualified reviewer using docs/CRYPTO-REVIEW-PACKAGE.md; resolve protocol blockers before encryption implementation.
6. Encrypted local vault and sync. Only after written security approval, implement vetted-library encryption, test vectors, idempotent sync, conflict preservation, backup, and recovery.
7. Native platforms and autofill. Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, Chromium/Firefox extensions, then desktop.
8. Security Center, TOTP, breach checks, sharing, import/export. Each feature requires privacy/security review and platform tests.

Current boundary: the Rust service is an API bootstrap only. /health/ready intentionally returns 503 until PostgreSQL integration is real. The web vault still uses demo in-memory data. No production deployment or release without explicit approval.