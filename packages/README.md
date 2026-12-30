# Shared Packages

Add a package here only when at least two applications or tools genuinely share a stable capability.

Planned candidates include:

- `@momken/contracts`: versioned API schemas and generated client contracts.
- `@momken/i18n`: shared locale metadata and message conventions.
- `@momken/design-tokens`: platform-neutral design tokens.

Do not create placeholder packages or move security-sensitive code here without a clear ownership boundary and tests. Shared cryptographic code requires the independent review gate documented in the security plan.
