# Momken Passwords

A privacy-first password manager for Android, iOS/iPadOS, macOS, Windows, Linux, web, and browser extensions.

Inspired by the clarity and interaction quality of Apple Passwords. Independent product; not affiliated with Apple and does not use Apple's proprietary assets or private services.

## Product goals

- Client-side encrypted vault with a carefully reviewed zero-knowledge design.
- Passwords, passkeys, verification codes, secure notes, Wi-Fi credentials, and other approved identity records.
- Native autofill and browser integration with strict origin matching.
- Encrypted multi-device sync, sharing groups, recovery, and import/export.
- Arabic RTL and English LTR; accessible light and dark themes.
- Platform-native secure storage and biometric unlock.

## Status

**Early implementation stage.** The repository includes an interactive, responsive Web Vault UI preview with Arabic RTL / English LTR, category filtering, search, demo-item creation/edit/delete, accessible dialogs, a client-side password generator, Security Center / Devices / Settings preview panels, and light/dark appearance. It uses in-memory sample data only. A minimal Rust/Axum API foundation provides liveness and fail-closed readiness endpoints. Account authentication, persistence, vault encryption, sync, autofill, and native apps are not implemented and are not production-ready.

## Repository structure

This repository is transitioning to a pnpm workspace monorepo while preserving the current Web Vault path during the first migration phase.

- Root package: Next.js Web Vault (temporary root application location).
- `apps/api/`: Rust/Axum API service, managed independently with Cargo.
- `apps/*`: future independently deployable applications.
- `packages/*`: shared, versioned libraries used by multiple workspace projects.
- `tooling/*`: shared development and test configuration packages.
- `docs/`: architecture, security, design, roadmap, and engineering records.

The root `pnpm-workspace.yaml` defines workspace globs and a dependency catalog. A single root lockfile is intended for all pnpm-managed projects. The first CI migration currently bootstraps dependency resolution; commit the generated `pnpm-lock.yaml` and switch CI to frozen-lockfile installs before treating dependency resolution as reproducible.

## Documentation

- [Product & Technical Architecture](docs/PRODUCT-ARCHITECTURE.md)
- [Security Threat Model](docs/THREAT-MODEL.md)
- [Cryptographic Protocol Draft — review required](docs/CRYPTOGRAPHIC-PROTOCOL-DRAFT.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Delivery Roadmap](docs/ROADMAP.md)
- [Web Vault Foundation](docs/WEB-VAULT-FOUNDATION.md)
- [Monorepo Structure](docs/architecture/MONOREPO.md)

## Engineering principles

- Ponytail full mode: YAGNI, native platform capabilities first, minimal dependencies.
- Ant-Apple Design: platform-aware detail, restrained visual hierarchy, accessible focus and motion.
- UI/UX Pro Max: responsive, accessible, RTL/LTR-aware design system.
- Security before convenience: no custom cryptography, no secrets in logs or analytics, and independent review before production.
- Tests and platform evidence are required before calling a feature complete.

## Web Vault development

Requirements: Node.js 20.9 or newer and pnpm 10.28.2.

```bash
pnpm install
pnpm test
pnpm build
pnpm test:e2e
pnpm dev
```

The GitHub Actions workflow runs unit tests, a production build, and Chromium end-to-end tests on pushes and pull requests to `main`. For local E2E runs, build first so `next start` can serve the app.

## Rust API

The API service lives in `apps/api/` and uses Axum + SQLx.

```bash
cargo fmt --manifest-path apps/api/Cargo.toml --all -- --check
cargo test --manifest-path apps/api/Cargo.toml --locked --all-targets
cargo clippy --manifest-path apps/api/Cargo.toml --locked --all-targets -- -D warnings
```

The service requires `DATABASE_URL` for startup and exposes:

- `GET /health/live` — process liveness.
- `GET /health/ready` — PostgreSQL-backed readiness check.

## License

License selection is pending project-owner confirmation. Do not assume this project is open-source licensed merely because the repository is public.
