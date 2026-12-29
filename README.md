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

**Early implementation stage.** The repository now includes an interactive, responsive Web Vault UI preview with Arabic RTL / English LTR, category filtering, search, demo-item creation/edit/delete, native accessible dialogs, a client-side cryptographic password generator, Security Center / Devices / Settings preview panels, and light/dark appearance. It uses in-memory sample data only. A minimal Rust/Axum API bootstrap now provides liveness and fail-closed readiness endpoints. An optional SQLx PostgreSQL pool and SELECT 1 readiness probe have been added, but schema migrations, account authentication, persistence, vault encryption, sync, autofill, and native apps are not implemented and are not production-ready. The readiness endpoint returns HTTP 503 when DATABASE_URL is absent or PostgreSQL is unavailable. The readiness endpoint intentionally returns HTTP 503 until PostgreSQL integration is complete.

## Documentation

- [Product & Technical Architecture](docs/PRODUCT-ARCHITECTURE.md)
- [Security Threat Model](docs/THREAT-MODEL.md)
- [Cryptographic Protocol Draft — review required](docs/CRYPTOGRAPHIC-PROTOCOL-DRAFT.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Delivery Roadmap](docs/ROADMAP.md)
- [Web Vault Foundation](docs/WEB-VAULT-FOUNDATION.md)

## Engineering principles

- Ponytail full mode: YAGNI, native platform capabilities first, minimal dependencies.
- Ant-Apple Design: platform-aware detail, restrained visual hierarchy, accessible focus and motion.
- UI/UX Pro Max: responsive, accessible, RTL/LTR-aware design system.
- Security before convenience: no custom cryptography, no secrets in logs or analytics, and independent review before production.
- Tests and platform evidence are required before calling a feature complete.

## Web Vault development

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm test
npm run build
npm run test:e2e
npm run dev
```

The GitHub Actions workflow runs unit tests, a production build, and Chromium end-to-end tests on pushes and pull requests to `main`. For local E2E runs, build first so `next start` can serve the app.

## Rust API bootstrap

The initial service lives in backend/ and uses Axum + SQLx. DATABASE_URL is optional for local startup; when provided, the service creates a bounded PostgreSQL pool. It exposes:

- GET /health/live — process liveness.
- GET /health/ready — uses SQLx to run SELECT 1 against PostgreSQL and returns HTTP 503 with database_not_configured or database_unavailable when it cannot verify the dependency. This is a basic readiness probe, not yet a production-ready database lifecycle or migration strategy.

Run checks with cd backend && cargo fmt --all -- --check && cargo test --all-targets && cargo clippy --all-targets -- -D warnings.

## License

License selection is pending project-owner confirmation. Do not assume this project is open-source licensed merely because the repository is public.
