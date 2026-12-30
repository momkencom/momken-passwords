# Handoff

Resume at https://github.com/momkencom/momken-passwords on branch main. Checkpoint: 2026-12-30.

1. Read README.md, docs/agent/STATUS.md, docs/agent/NEXT.md, docs/agent/DECISIONS.md, docs/PRODUCT-ARCHITECTURE.md, docs/THREAT-MODEL.md, docs/CRYPTOGRAPHIC-PROTOCOL-DRAFT.md, and docs/architecture/MONOREPO.md.
2. pnpm 10.28.2 is pinned at the root. Next.js Web Vault lives in `apps/web/` as `@momken/passwords-web`. Root `pnpm-lock.yaml` is committed and CI uses frozen installs.
3. Web CI is green: https://github.com/momkencom/momken-passwords/actions/runs/52700253999 — frozen install, workspace check, 11 Node tests, Next production build, Chromium install, and 11 E2E tests passed.
4. Rust API uses Axum 0.8 and remains Cargo-managed under `apps/api/`.
5. A reusable `ApiJson<T>` extractor is implemented in `apps/api/src/extractors.rs`. Use it for future JSON handlers instead of bare Axum `Json<T>`. It maps malformed JSON, deserialization errors, empty body, and missing/unsupported content type to a static 400 `VALIDATION_ERROR` envelope. Body buffering failures and unknown rejections map to generic 500.
6. Rust API validation CI is green: https://github.com/momkencom/momken-passwords/actions/runs/52700253969 — rustfmt, 20 unit tests, 4 PostgreSQL integration tests, and Clippy with warnings denied passed.
7. Do not add account or vault endpoints before independent cryptographic review. Production cryptography remains blocked on written external review.
8. Next queue begins with a real keyboard/screen-reader accessibility audit. Automated Playwright coverage is not a substitute for assistive-technology verification.
9. Prefer GitHub-only code edits. Do not use MKTerminal2 for coding. Use Context7 for current framework/API documentation and TDD for behavior changes.
10. Keep credentials in demo memory only until protocol review and secure storage implementation are complete.
11. No production deployment, force push, destructive changes, or release publication without explicit approval.
