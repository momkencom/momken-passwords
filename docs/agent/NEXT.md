# Next Work Queue

1. **Web Vault accessibility audit (manual verification outstanding).** Execute the checklist in `docs/ACCESSIBILITY-MANUAL-AUDIT.md`: real keyboard and screen-reader checks in Arabic RTL and English LTR, 200%/400% zoom and reflow, contrast, focus order, dialog announcements, and touch behavior. Record actual findings; automated Playwright checks do not replace assistive-technology testing. This requires a real browser plus assistive technology; do not report it complete based on CI alone.
2. **Independent cryptographic review.** Engage a qualified external reviewer using docs/CRYPTO-REVIEW-PACKAGE.md. Obtain written findings before protocol freeze. This is a required external review gate, not something to simulate internally.
3. **Finalize cryptographic protocol.** After review, resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, sharing, and cross-platform test vectors.
4. **Only after written security approval:** implement encrypted local vault storage. Never persist plaintext credentials.
5. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
6. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
7. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.

Completed: pnpm workspace migration, Next.js extraction to apps/web, and reusable Axum 0.8 `ApiJson<T>` validation boundary with tests for malformed JSON, unsupported content type, empty body, and valid JSON.

Do not add account or vault endpoints before the cryptographic review gate. Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval. Do not implement production cryptography before independent written review.
