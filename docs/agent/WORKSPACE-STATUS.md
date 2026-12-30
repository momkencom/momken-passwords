# pnpm Workspace Status

Updated: 2026-12-30

## Implemented

- Root pnpm workspace pinned to pnpm 10.28.2.
- Workspace scopes: `apps/*`, `packages/*`, and `tooling/*`.
- Central catalog for Next.js, React, TypeScript, and shared type dependencies.
- Strict workspace settings in `.npmrc`.
- Next.js Web Vault extracted to `apps/web/` as `@momken/passwords-web`.
- Root package is a private workspace orchestrator with filtered scripts for the Web Vault and Cargo commands for the Rust API.
- Playwright pinned to 1.66.1.
- Root `pnpm-lock.yaml` generated and committed by GitHub Actions.
- Playwright webServer uses pnpm from the app workspace.
- Web CI uses frozen lockfile installation, lockfile caching, workspace listing, unit tests, production build, and Chromium E2E.
- Rust API remains Cargo-managed at `apps/api/` with its own Cargo.lock.

## Verification evidence

- **Latest extracted-workspace Web CI passed**: https://github.com/momkencom/momken-passwords/actions/runs/52699465989
  - frozen lockfile install succeeded
  - workspace listing succeeded
  - all 11 unit tests passed
  - Next.js production build passed
  - Chromium installation passed
  - all 11 Playwright E2E tests passed
- pnpm lockfile generation succeeded: https://github.com/momkencom/momken-passwords/actions/runs/52698912371
- Earlier pnpm workspace bootstrap Web CI succeeded: https://github.com/momkencom/momken-passwords/actions/runs/52696133253
- Rust API modularization CI succeeded: https://github.com/momkencom/momken-passwords/actions/runs/52602165997

## Follow-up

- Add shared workspace packages only when at least two applications consume a stable capability.
- Manual screen-reader and browser zoom audit remains outstanding.
- Independent cryptographic review remains mandatory before production cryptography.
- No production deployment has been performed.

## Security boundary

The Web Vault still uses in-memory demo data only. No real credential persistence, encryption, account authentication, authorization, sync, autofill, or production backend is implemented. Do not enter real credentials.
