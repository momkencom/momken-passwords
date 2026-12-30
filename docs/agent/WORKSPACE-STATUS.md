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

## CI observations

- Initial pnpm CI run 52696013100 failed before dependency installation because `actions/setup-node` with `cache: pnpm` requires a pnpm-lock.yaml, which does not yet exist.
- Removed the setup-node pnpm cache option for the bootstrap phase. The corrected workflow is in commit `ece3b8a7d155707a74846602555c2239de65b8b3`.
- Corrected Web CI run 52696133253 was queued at the last check. Its install, unit test, build, and E2E results are not yet known.
- Rust API CI run 52602165997 completed successfully: formatting, tests, PostgreSQL integration tests, and Clippy all passed.

## Known bootstrap gaps

- The root `pnpm-lock.yaml` has not yet been generated or committed.
- `@playwright/test` still uses a `latest` range and must be pinned before the lockfile is finalized.
- Web CI currently uses `pnpm install --no-frozen-lockfile` as a temporary bootstrap step. This is not the final reproducible CI configuration.

## Required next checks

1. Confirm corrected Web CI run 52696133253 completes; diagnose and fix any install, test, build, or E2E failure.
2. Pin Playwright to a reviewed version compatible with the existing configuration.
3. Generate and commit `pnpm-lock.yaml` with pnpm 10.28.2.
4. Change CI to `pnpm install --frozen-lockfile` and enable lockfile-based caching.
5. Re-run unit tests, Next.js production build, and Chromium E2E tests.

Do not claim the workspace migration complete until the lockfile and CI checks are verified.
