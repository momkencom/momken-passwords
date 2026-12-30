# Next Work Queue

1. **API validation boundary.** Add a reusable Axum request-validation boundary and focused tests proving malformed JSON, unsupported content type, and missing request body map to stable 400 `VALIDATION_ERROR` envelopes, while unexpected handler failures map to generic 500 responses without leaking internals. Use Context7 for the exact Axum 0.8 rejection APIs. Do not add account or vault routes yet.
2. **Web Vault accessibility audit (manual verification outstanding).** Perform real keyboard and screen-reader checks in Arabic RTL and English LTR, including 200% browser zoom, high-contrast behavior, focus order, dialog announcements, and touch-target sizing. Record actual findings; automated Playwright checks do not replace assistive-technology testing.
3. **Independent cryptographic review.** Engage a qualified external reviewer using docs/CRYPTO-REVIEW-PACKAGE.md. Obtain written findings before protocol freeze.
4. **Finalize cryptographic protocol.** Resolve KDF parameters, password encoding, deterministic serialization, device wrapping, recovery, rollback, sharing, and cross-platform test vectors.
5. **Only after written security approval:** implement encrypted local vault storage. Never persist plaintext credentials.
6. **Identity and device lifecycle:** WebAuthn RP, account sessions, device enrollment and revocation, with security tests.
7. **Sync and recovery:** encrypted sync operations, idempotency, conflict preservation, encrypted backup, and restore.
8. **Native platforms and autofill:** Kotlin Multiplatform core, Android Autofill, iOS Credential Provider, browser extensions, then desktop.

Workspace migration is verified: pnpm 10.28.2, root lockfile, frozen installs, and Web Vault extraction to apps/web are in place. Do not move or duplicate the Web Vault back to the repository root.

Do not claim a feature or platform complete until its build and relevant tests run. Do not deploy or publish a production release without explicit approval. Do not implement production cryptography before independent written review.
