# Next Work Queue

1. **Web Vault accessibility audit (in progress).** Automated Playwright coverage now exercises RTL/LTR touch-target sizing, forced-colors / increased contrast, 640 CSS-pixel reflow (200% zoom representative), reduced motion, keyboard skip navigation, and dialog focus. Finish a real manual keyboard and screen-reader audit across Arabic RTL and English LTR, including 200% browser zoom, high-contrast behavior, focus order, dialog announcements, and touch-target sizing. Record actual findings; do not claim manual verification until performed. Do not claim the manual audit has occurred until performed.
2. **API modular boundaries.** Extract the transport error envelope and request-ID behavior into a reusable API error/middleware module; add consistent validation and internal-error mappings before introducing account or vault handlers.
3. **Independent cryptographic review.** Engage a qualified external reviewer using docs/CRYPTO-REVIEW-PACKAGE.md. Obtain written findings before protocol freeze.
4. **Finalize cryptographic protocol.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, sharing, and cross-platform test vectors.
5. **Only after security approval:** implement encrypted local vault storage. Never persist plaintext credentials.
6. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
7. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
8. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval.
