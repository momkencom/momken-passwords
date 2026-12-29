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

**Foundation stage.** The repository currently contains the initial product architecture, threat model, design system, and delivery roadmap. No application feature is yet declared implemented or production-ready.

## Documentation

- [Product & Technical Architecture](docs/PRODUCT-ARCHITECTURE.md)
- [Security Threat Model](docs/THREAT-MODEL.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Delivery Roadmap](docs/ROADMAP.md)

## Engineering principles

- Ponytail full mode: YAGNI, native platform capabilities first, minimal dependencies.
- Ant-Apple Design: platform-aware detail, restrained visual hierarchy, accessible focus and motion.
- UI/UX Pro Max: responsive, accessible, RTL/LTR-aware design system.
- Security before convenience: no custom cryptography, no secrets in logs or analytics, and independent review before production.
- Tests and platform evidence are required before calling a feature complete.

## License

License selection is pending project-owner confirmation. Do not assume this project is open-source licensed merely because the repository is public.
