# Applications

This directory contains deployable application and service projects.

- `api/`: Rust/Axum API service. Its dependencies and build are managed by Cargo, not pnpm.
- The Next.js Web Vault remains the root pnpm workspace project for this migration phase. Moving it into `apps/web/` is intentionally deferred until CI, deployment paths, and existing browser tests are migrated together.

Future platform applications should use one directory per independently built application (for example, `apps/android/`, `apps/ios/`, or `apps/extension-chromium/`) and must declare their own package manifest when they are Node-based.
