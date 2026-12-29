# Next Work Queue

1. **Verify latest Web CI and resolve failures.** Acceptance: npm test and production build pass on the current main head.
2. **Complete Web Vault interaction/accessibility slice.** Add keyboard and dialog behavior, item edit/delete for demo records, robust empty/error states, and browser E2E checks. Acceptance: responsive, keyboard, RTL/LTR, and screen-reader checks are recorded.
3. **Finalize cryptographic protocol review package.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, and sharing decisions with an independent reviewer. Acceptance: reviewed protocol, test vectors, threat-model updates, no critical open questions.
4. **Only after security approval:** implement encrypted local vault storage and cross-platform test vectors. Never persist plaintext credentials.
5. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
6. **Sync and recovery:** encrypted operation protocol, idempotency, conflict preservation, backup and restore.
7. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.
8. **Security Center, TOTP, breach checks, sharing, import/export:** each behind privacy/security review and platform tests.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval.
