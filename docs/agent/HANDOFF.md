# Handoff

Resume at https://github.com/momkencom/momken-passwords on branch main. Workspace extraction checkpoint: 2026-12-30.

1. Read README.md, docs/agent/STATUS.md, docs/agent/NEXT.md, docs/agent/DECISIONS.md, docs/PRODUCT-ARCHITECTURE.md, docs/THREAT-MODEL.md, docs/CRYPTOGRAPHIC-PROTOCOL-DRAFT.md, and docs/architecture/MONOREPO.md.
2. pnpm 10.28.2 is pinned at the root. The root workspace catalog owns compatible Next.js/React/TypeScript dependency ranges.
3. The Next.js Web Vault lives in `apps/web/` as `@momken/passwords-web`. The root package is a private script orchestrator. Run commands from the repository root using `pnpm dev:web`, `pnpm test`, `pnpm build`, `pnpm test:e2e`, and `pnpm typecheck:web`.
4. Root `pnpm-lock.yaml` is generated and committed. Web CI uses `pnpm install --frozen-lockfile`, root lockfile caching, and a workspace consistency check.
5. Playwright is pinned to 1.66.1 and its webServer starts through pnpm. The lockfile workflow watches root and `apps/web/package.json`.
6. Rust API under `apps/api/` remains Cargo-managed with its own Cargo.lock.
7. **Latest extracted-workspace Web CI passed**: https://github.com/momkencom/momken-passwords/actions/runs/52699465989 — frozen install, workspace check, 11 unit tests, production build, Chromium installation, and 11 E2E tests all passed.
8. **Rust API modularization CI passed**: https://github.com/momkencom/momken-passwords/actions/runs/52602165997.
9. Next engineering task: implement API validation boundary and tests for malformed JSON/content type/missing body using current Axum 0.8 docs. Do not add account/vault routes before security review gates.
10. Prefer GitHub-only code edits. Do not use MKTerminal2 for coding. Use Context7 for current framework/API documentation and TDD for behavior changes.
11. Keep credentials in demo memory only until protocol review and secure storage implementation are complete.
12. No production deployment, force push, destructive changes, or release publication without explicit approval.
13. Do not implement production cryptography before a qualified independent reviewer provides written findings.
