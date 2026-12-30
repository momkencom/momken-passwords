# Applications

This directory contains independently built application and service projects.

- `web/`: Next.js Web Vault, package name `@momken/passwords-web`, managed by the root pnpm workspace.
- `api/`: Rust/Axum API service. Its dependencies and build are managed independently with Cargo, not pnpm.

Future platform applications should use one directory per independently built application (for example, `apps/android/`, `apps/ios/`, or `apps/extension-chromium/`). Each Node-based app must declare its own package manifest and use the root workspace catalog where appropriate.
