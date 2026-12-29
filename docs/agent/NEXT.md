# Next Work Queue

1. **Verify current main CI.** The keyboard skip-navigation and active-panel semantics regression test has been added; confirm unit tests, production build, and Chromium E2E pass on the latest main head.
2. **Complete Web Vault accessibility verification.** Perform a manual keyboard and screen-reader audit across Arabic RTL and English LTR, including dialog focus/return behavior, reduced motion, zoom, and high-contrast behavior. Do not claim this manual audit has occurred until it is actually performed.
3. **Arrange independent review using `docs/CRYPTO-REVIEW-PACKAGE.md`.** The package is prepared, but a qualified external reviewer has not been engaged. Obtain written findings and resolve all blockers before protocol freeze.
4. **Finalize cryptographic protocol decisions.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, and sharing decisions with an independent reviewer. Acceptance: reviewed protocol, cross-platform test vectors, threat-model updates, and no critical open questions.
5. **Only after security approval:** implement encrypted local vault storage and cross-platform test vectors. Never persist plaintext credentials.
6. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
7. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
8. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.
9. **Security Center, TOTP, breach checks, sharing, import/export:** each behind privacy/security review and platform tests.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval.
