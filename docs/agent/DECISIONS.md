# Architecture Decisions

## 2026-12-29 — Initial implementation baseline
- Web: Next.js App Router and TypeScript.
- Web Vault is currently a local in-memory preview; no persistence or backend.
- Arabic RTL is default; English LTR is supported.
- Local password generation uses the browser Web Crypto CSPRNG with rejection sampling; generated values are not persisted.
- Rust modular monolith and PostgreSQL remain proposed backend choices, not implemented.
- Kotlin Multiplatform remains the proposed shared mobile/domain direction; native APIs own autofill and secure storage.
- No production cryptography until independent review approves the protocol.
- Candidate crypto proposal: Argon2id v=19 for password KDF; XChaCha20-Poly1305 for vault item and password envelopes. Parameters and protocol details remain unapproved.
- Device-local key protection must use native OS secure storage; platform-specific guarantees require separate review.
- Account authentication is separate from vault decryption.
