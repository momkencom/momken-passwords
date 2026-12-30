# Handoff

Resume at https://github.com/momkencom/momken-passwords on branch main. Workspace migration checkpoint: 2026-12-30.

1. Read README.md, docs/agent/STATUS.md, docs/agent/NEXT.md, docs/agent/DECISIONS.md, docs/PRODUCT-ARCHITECTURE.md, docs/THREAT-MODEL.md, docs/CRYPTOGRAPHIC-PROTOCOL-DRAFT.md, and docs/architecture/MONOREPO.md.
2. The Rust API modularization CI run 52602165997 completed successfully: formatting, tests (including PostgreSQL integration), and Clippy all passed.
3. The repository now has a root pnpm workspace, pnpm 10.28.2 packageManager pin, dependency catalog, .npmrc, pnpm-based Web CI, and workspace boundary documentation.
4. The Next.js Web Vault remains at the repository root intentionally. Do not move it into apps/web until the migration can update and verify all app paths, Playwright configuration, CI, and deployment configuration together.
5. **Important:** pnpm-lock.yaml has not yet been generated or committed. Web CI temporarily uses `pnpm install --no-frozen-lockfile`. The next task is to generate and commit the lockfile, pin the Playwright dependency instead of `latest`, then switch CI to `--frozen-lockfile`.
6. pnpm manages JavaScript/TypeScript workspace projects only. The Rust API under apps/api remains Cargo-managed with apps/api/Cargo.lock.
7. Prefer GitHub-only code edits. Do not use MKTerminal2 for coding. Use Context7 for current framework/API documentation and TDD for behavior changes.
8. Keep all credentials in demo memory only until protocol review and secure storage implementation are complete.
9. Do not claim tests passed unless GitHub Actions or an actual execution tool proves it. Do not claim browser/native tests that were not run.
10. No production deployment, force push, destructive changes, or release publication without explicit approval.
11. Do not implement production cryptography before a qualified independent reviewer provides written findings.
