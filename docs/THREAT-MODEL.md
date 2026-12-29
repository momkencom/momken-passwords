# Security Threat Model

Status: initial working model — not a security certification.

## Assets
- Master secret and derived keys.
- Vault data-encryption key and item plaintext.
- Passkey private credential material stored by the user.
- Device keys and recovery material.
- Session cookies, refresh tokens, WebAuthn challenges.
- Shared-group keys, membership state, and encrypted backups.
- Autofill origin decisions and browser extension permissions.

## Trust boundaries
1. User input and clipboard → client process.
2. Client process → local database and platform keystore.
3. Client → network/API.
4. API → PostgreSQL and object storage (if introduced).
5. One device → another device through encrypted sync.
6. Vault owner → invited sharing-group member.
7. Browser page → extension content script/background process.
8. Third-party breach-check provider → privacy-preserving query interface.

## Adversaries
- Network attacker and malicious Wi-Fi.
- Compromised or malicious server operator.
- Malicious website attempting credential phishing or autofill abuse.
- Malicious browser extension or compromised dependency.
- Stolen, unlocked, rooted, or jailbroken device.
- Malicious invited group member.
- Account takeover attacker abusing password reset, recovery, or device enrollment.
- Supply-chain attacker targeting build dependencies or release pipeline.

## Security objectives
- Confidentiality: server and network observers cannot read vault item content.
- Integrity: tampering, reordering, replay, and cross-vault substitution are detected.
- Authentication: WebAuthn challenges are origin-bound, short-lived, and single-use.
- Authorization: device, item, and group access is least-privilege and revocable.
- Availability: encrypted data can be recovered through documented recovery paths.
- Privacy: no secrets in logs, analytics, crash reports, URLs, or support exports.
- Usability: security controls are understandable and do not create unsafe workarounds.

## Principal risks and controls

| Threat | Required control | Verification |
|---|---|---|
| Server database breach | Client-side AEAD encryption; no plaintext keys | Inspect DB fixtures and integration tests |
| Weak master secret | Argon2id with calibrated memory/time parameters; rate-limit local guesses where possible | KDF parameter tests and usability benchmark |
| Nonce reuse | Cryptographic library nonce generation and envelope versioning | Property tests and design review |
| Ciphertext substitution | AEAD associated data binds vault, item, revision, and schema version | Tamper tests |
| Replay of sync operation | Idempotency key, monotonic cursor, server-side replay detection | Duplicate/reordered request tests |
| WebAuthn replay | Store ceremony state server-side, expire quickly, consume exactly once | Replay and expiry tests |
| Autofill phishing | Exact origin matching, IDN normalization, user confirmation, no fuzzy fill | Malicious-origin E2E tests |
| Extension overreach | Minimal host permissions, no broad default access, clear per-origin UI | Manifest and permission review |
| Device theft | OS secure storage, biometric gate, short auto-lock, remote device revocation | Device-level tests |
| Group member revocation | Rotate group key and rewrap accessible records | Membership-change integration tests |
| Password breach lookup leaks secret | k-anonymity or equivalent privacy-preserving protocol; never send raw password | Network capture tests |
| Import/export leakage | Explicit confirmation, encrypted export option, temporary-file cleanup | File-system and UX tests |
| Supply-chain compromise | Lockfiles, dependency scanning, provenance, protected CI | CI policy checks |

## Mandatory engineering controls
- Treat every API route and server action as a public endpoint: authenticate and authorize on every request.
- Validate all untrusted input at trust boundaries.
- Use TLS, secure/HttpOnly/SameSite cookies for web sessions, CSRF defenses where applicable, and strict CORS.
- Rate-limit login, recovery, WebAuthn, sharing invitations, and breach-check endpoints.
- Keep WebAuthn ceremony state server-side, short-lived, and single-use.
- Never log passwords, TOTP seeds, recovery codes, private keys, authorization headers, decrypted payloads, or raw clipboard contents.
- Avoid telemetry that can reconstruct a user's vault contents.
- Use generic authentication errors where detailed errors enable account enumeration.
- Apply CSP, Trusted Types where feasible, and dependency review to web and extension surfaces.
- Use reproducible builds, protected branches, least-privilege CI tokens, and secret scanning.

## Residual risks to communicate
- A compromised unlocked endpoint can expose plaintext currently available to that endpoint.
- Revocation cannot erase data a recipient previously copied or exported.
- Browser autofill requires careful origin and frame handling; some sites will not be supported.
- Recovery options necessarily change the trust model and must be disclosed.
- Zero-knowledge does not automatically hide all metadata (account identifiers, timing, device count, item counts, sharing relationships may remain visible unless separately protected).

## Release blockers
- Independent review of key hierarchy, KDF parameters, AEAD usage, nonce lifecycle, recovery, sharing/revocation, and migration.
- Penetration testing of web, API, mobile, desktop, and extensions.
- Verified no-secret logging and telemetry.
- Backup/restore and device-revocation exercises.
- Security incident response and vulnerability disclosure process.


## Current protocol design status

A candidate protocol has been documented in [Cryptographic Protocol Draft](CRYPTOGRAPHIC-PROTOCOL-DRAFT.md). It is not approved. KDF cost calibration, password encoding, deterministic envelope format, platform secure-storage behavior, recovery encoding, sharing key agreement, rollback detection, test vectors, and independent review remain open. No production encryption implementation is authorized by this draft.
