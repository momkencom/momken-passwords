# Next Work Queue

1. **Verify the extracted web workspace.** Confirm frozen-lockfile CI completes, including production build and Chromium E2E. Keep `apps/web/` as the sole owner of the Next.js application.
2. **Stabilize workspace tooling.** Add a reusable shared TypeScript/test/lint config only when there are multiple real consumers. Keep `packages/` and `tooling/` free of placeholder packages.
3. **API validation boundary.** Add a small reusable request-validation boundary and focused tests proving malformed input maps to a stable 400 `VALIDATION_ERROR` envelope, while unexpected failures map to a generic 500 without leaking internals. Do not add account or vault routes yet.
4. **Web Vault accessibility audit (manual verification outstanding).** Perform real keyboard and screen-reader checks in Arabic RTL and English LTR, including 200% browser zoom, high-contrast behavior, focus order, dialog announcements, and touch-target sizing. Record actual findings; automated Playwright checks do not replace assistive-technology testing.
5. **Independent cryptographic review.** Engage a qualified external reviewer using docs/CRYPTO-REVIEW-PACKAGE.md. Obtain written findings before protocol freeze.
6. **Finalize cryptographic protocol.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, sharing, and cross-platform test vectors.
7. **Only after written security approval:** implement encrypted local vault storage. Never persist plaintext credentials.
8. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
9. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
10. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval. Do not implement production cryptography before independent written review.
