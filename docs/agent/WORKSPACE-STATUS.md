# pnpm Workspace Status

Updated: 2026-12-30

## Implemented

- Added root `pnpm-workspace.yaml` with `apps/*`, `packages/*`, and `tooling/*` scopes.
- Added a central catalog for Next.js, React, TypeScript, and shared type packages.
- Pinned pnpm 10.28.2 in the root package manifest.
- Added strict workspace settings in `.npmrc`.
- Migrated the Web Vault CI commands from npm to pnpm.
- Added workspace boundary documentation for apps, shared packages, tooling, and migration sequencing.
- Kept the Web Vault at the root to avoid breaking existing Next.js and Playwright paths.
- Kept the Rust API independent under Cargo.

## Known bootstrap gaps

- The root `pnpm-lock.yaml` has not yet been generated or committed.
- `@playwright/test` still uses a `latest` range and must be pinned before the lockfile is finalized.
- Web CI currently uses `pnpm install --no-frozen-lockfile` as a temporary bootstrap step. This is not the final reproducible CI configuration.
- The pnpm migration has not yet been verified by a completed GitHub Actions run.

## Required next checks

1. Pin Playwright to the reviewed version compatible with the existing Playwright configuration.
2. Generate and commit `pnpm-lock.yaml` with pnpm 10.28.2.
3. Change CI to `pnpm install --frozen-lockfile`.
4. Run unit tests, Next.js production build, and Chromium E2E tests.
5. Confirm Cargo/Rust CI remains green and unaffected.

Do not claim the workspace migration complete until the lockfile and CI checks are verified.
