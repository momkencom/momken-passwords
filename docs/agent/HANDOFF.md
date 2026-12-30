# Handoff

Resume at https://github.com/momkencom/momken-passwords on branch main. Workspace extraction checkpoint: 2026-12-30.

1. Read README.md, docs/agent/STATUS.md, docs/agent/NEXT.md, docs/agent/DECISIONS.md, docs/PRODUCT-ARCHITECTURE.md, docs/THREAT-MODEL.md, docs/CRYPTOGRAPHIC-PROTOCOL-DRAFT.md, and docs/architecture/MONOREPO.md.
2. pnpm 10.28.2 is pinned at the root. The root workspace catalog owns compatible Next.js/React/TypeScript dependency ranges.
3. The Next.js Web Vault now lives in `apps/web/` as `@momken/passwords-web`. The root package is a private script orchestrator. Run commands from the repository root using `pnpm dev:web`, `pnpm test`, `pnpm build`, and `pnpm test:e2e`.
4. Root `pnpm-lock.yaml` is generated and committed. Web CI uses `pnpm install --frozen-lockfile` and caches by the root lockfile.
5. Playwright is pinned to 1.66.1 and its web server starts through pnpm. The lockfile workflow watches root and `apps/web/package.json`.
6. Rust API under `apps/api/` remains Cargo-managed with its own Cargo.lock. The workspace extraction did not move or alter Rust source.
7. Latest frozen-lockfile Web CI run 52699204876 had passed install, workspace listing, unit tests, and production build; Chromium setup/E2E were in progress at the last check. Verify completion before proceeding.
8. Prefer GitHub-only code edits. Do not use MKTerminal2 for coding. Use Context7 for current framework/API documentation and TDD for behavior changes.
9. Keep credentials in demo memory only until protocol review and secure storage implementation are complete.
10. Do not claim tests passed unless GitHub Actions or an actual execution tool proves it. Do not claim browser/native tests that were not run.
11. No production deployment, force push, destructive changes, or release publication without explicit approval.
12. Do not implement production cryptography before a qualified independent reviewer provides written findings.
