# Monorepo Architecture

Updated: 2026-12-30

## Goals

- Keep one Git repository and one pnpm workspace for JavaScript/TypeScript projects.
- Keep Rust services independently buildable with Cargo.
- Centralize compatible JavaScript dependency versions in the workspace catalog.
- Make application ownership and deployment boundaries explicit.
- Avoid extracting shared packages before there is real cross-application reuse.

## Current workspace

- `apps/web/`: Next.js Web Vault, package name `@momken/passwords-web`.
- `apps/api/`: Rust/Axum service, independently managed by Cargo.
- `packages/*`: shared libraries; add only when there are at least two real consumers.
- `tooling/*`: shared build, lint, type, and test configuration.

The root `package.json` is a private workspace orchestrator. It exposes convenience scripts and does not own the Next.js runtime dependencies. The root `pnpm-lock.yaml` contains the workspace importers, including `apps/web`.

## Dependency policy

- Pin the package manager using the root `packageManager` field (pnpm 10.28.2).
- Use the pnpm workspace catalog for common framework and type dependencies.
- Use `workspace:` protocol for dependencies between local packages.
- Keep one shared `pnpm-lock.yaml` at the repository root.
- Do not use `latest` for long-lived dependencies; pin reviewed versions/ranges and let the lockfile capture exact resolutions.
- CI must use `pnpm install --frozen-lockfile`.
- Node-based apps own their direct dependencies and scripts; root scripts delegate with `pnpm --filter`.

## Package boundaries

A shared package must have a clear owner, a narrow public API, tests, and at least two real consumers. Avoid circular dependencies and application-to-application imports. Applications may depend on packages; packages must not depend on applications.

Security-sensitive modules, especially vault cryptography and key management, must not be moved into a shared package until the protocol and implementation have passed the independent security-review gate.

## CI and release boundaries

- Web workspace checks run through pnpm with frozen lockfile installation and root lockfile caching.
- Rust API checks run through Cargo with the committed `apps/api/Cargo.lock`.
- Each deployable application should eventually have a filtered build/test command and its own deployment configuration.
- CI caching must use the root pnpm lockfile and package manager version.
- The lockfile generation workflow watches root and application package manifests and commits regenerated lockfiles to main.

## Migration sequence

1. Establish pnpm workspace configuration.
2. Pin Playwright, generate the root lockfile, and verify frozen installs.
3. Extract the Next.js Web Vault into `apps/web/` and delegate root scripts to that package.
4. Keep shared packages empty until a real second consumer exists.
5. Add native and extension projects under `apps/` as their platform build pipelines become available.
6. Add shared contracts, i18n, and design-token packages only when cross-app consumers justify them.

## Non-goals

This workspace setup does not claim that native applications, shared cryptography, account authentication, vault sync, or production deployments exist. It does not alter the security review requirements.
