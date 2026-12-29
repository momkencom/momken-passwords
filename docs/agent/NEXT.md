# Next Work Queue

1. **Verify the latest CI on the current main head.** Acceptance: unit tests, Next.js production build, and Chromium E2E all pass after the latest documentation/security commits.
2. **Complete Web Vault verification slice.** Chromium E2E now covers RTL/LTR, responsive widths, CRUD, generator dialog, and settings. Add robust error/empty states only where real app flows need them, and perform a manual screen-reader/keyboard audit. Acceptance: responsive, keyboard, RTL/LTR, and screen-reader checks are recorded.
3. **Finalize cryptographic protocol review package.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, and sharing decisions with an independent reviewer. Acceptance: reviewed protocol, test vectors, threat-model updates, no critical open questions.
4. **Only after security approval:** implement encrypted local vault storage and cross-platform test vectors. Never persist plaintext credentials.
5. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
6. **Sync and recovery:** encrypted operation protocol, idempotency, conflict preservation, backup and restore.
7. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.
8. **Security Center, TOTP, breach checks, sharing, import/export:** each behind privacy/security review and platform tests.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval.
