# Momken Passwords — Product & Technical Architecture

## Product intent
Build an independent, privacy-first password manager inspired by the interaction quality and feature breadth of Apple Passwords. This is not an Apple product and will not use Apple's proprietary assets, branding, private APIs, or claim compatibility with iCloud Keychain.

## Supported surfaces
- Android: native app, Android Autofill Framework integration, biometric unlock, secure device storage.
- iOS/iPadOS: native app, AutoFill Credential Provider extension, LocalAuthentication and Keychain-backed key wrapping.
- macOS: desktop client with platform-native credential and secure-storage integrations.
- Windows and Linux: desktop clients with OS-appropriate secure storage and browser integration.
- Web Vault: responsive browser application.
- Browser extensions: Chromium browsers first, then Firefox; credential matching and fill with explicit user confirmation.
- Shared core: domain models, vault operations, sync protocol, validation, and cryptographic interfaces.

Platform availability is staged. A feature is not considered shipped until native integration and platform-specific tests pass.

## Architecture principles
1. Client-side encryption before network transmission. The service stores ciphertext and the minimum metadata required for sync and sharing.
2. Zero-knowledge is a verifiable security property, not a marketing claim. Document exactly which metadata the service can observe.
3. Cryptographic operations use maintained, reviewed libraries and standard constructions. Do not invent primitives or protocols.
4. Native platform APIs own biometrics, autofill, secure enclave/keystore integration, and OS lifecycle behavior.
5. Keep the backend as a modular Rust service initially; do not split into microservices before independent scaling or ownership requires it.
6. PostgreSQL stores account, device, encrypted vault envelope, sync cursor, sharing metadata, and audit/security events. It never stores plaintext vault fields or master keys.
7. Offline-first local vault access is a first-class behavior. Sync must be conflict-aware and recoverable.
8. Passkeys used to sign in to Momken Passwords (RP credentials) are distinct from passkeys stored inside the user's vault (credential material). Their data models and threat boundaries must not be conflated.

## Proposed technology baseline
- Android/iOS/shared domain: Kotlin Multiplatform; Compose Multiplatform where a shared UI is appropriate, with native extension targets and platform APIs implemented in platform source sets.
- macOS/Windows/Linux: evaluate Compose Desktop coverage and native integration gaps before committing to one UI shell for all operating systems.
- Web Vault: Next.js App Router + TypeScript.
- Backend: Rust modular monolith with explicit API boundaries.
- Database: PostgreSQL.
- Passkey authentication: WebAuthn/FIDO2 relying-party implementation. Registration/authentication ceremony state is server-side, single-use, short-lived, and rate-limited.
- Browser extensions: WebExtensions API with minimum host permissions and explicit origin matching.
- CI: GitHub Actions with platform-specific build/test jobs and secret scanning.

This is a baseline, not a license to add dependencies blindly. Pin versions only after checking current official documentation and compatibility.

## Core domain
- VaultItem: id, type, encrypted_payload, encrypted_metadata, created_at, updated_at, revision, deleted_at.
- Item types: Login, PasskeyCredential, SecureNote, CreditCard (jurisdiction and policy dependent), Identity, WiFiNetwork, VerificationCode, SSHKey (future gated capability).
- Folder/Collection and tags.
- CredentialGroup and membership/permission records for sharing.
- Device and device key envelope.
- Sync operation with stable idempotency key and monotonic per-vault revision.
- SecurityFinding: finding type, item reference, timestamp, remediation state; never store submitted plaintext password.
- ImportJob and ExportJob with explicit user confirmation and sensitive temporary-file handling.

## Encryption and key hierarchy (design target; security review required)
- A user-controlled secret derives a key-encryption key using a memory-hard KDF (Argon2id) with per-vault random salt and calibrated parameters.
- A random vault data-encryption key encrypts item payloads using a vetted AEAD construction.
- The vault key is wrapped for authorized devices using device-bound keys held by platform secure storage.
- Sharing uses per-group keys and explicit recipient/device key envelopes; revocation rotates group keys and re-envelopes surviving items.
- Every encrypted record uses unique nonces, authenticated context, versioned envelopes, and explicit algorithm identifiers.
- Recovery is opt-in and must explain the trust trade-off. No silent server-side escrow of plaintext-equivalent keys.
- Exact algorithms, parameters, envelope format, nonce policy, rotation, recovery, and migration rules require independent cryptographic review before production.

## Backend modules
- Identity & sessions
- WebAuthn relying party
- Device enrollment and revocation
- Vault envelope/sync API
- Sharing and group membership
- Security notifications and breach-check proxy
- Import/export job orchestration
- Rate limiting, audit trail, abuse controls

## Sync semantics
- Append-only, idempotent encrypted operations with per-vault sequence/cursor.
- Last-write-wins is not sufficient for every field. Define item-level conflict resolution and preserve recoverable conflict copies.
- Device revocation blocks future sync and sharing-key access; document limits for already-exported or cached plaintext.
- Server never resolves conflicts by decrypting content.

## Security-sensitive user journeys
1. Create vault and establish recovery policy.
2. Enroll a new device with explicit approval from an existing trusted device or recovery flow.
3. Unlock vault using master secret or device-bound biometric gate.
4. Create/edit/delete item and verify local encryption before sync.
5. Autofill exact matching origin only, with user-visible confirmation and safe handling of subdomains/IDN.
6. Create/share group, invite recipient, accept, rotate group key on membership changes.
7. Report a compromised/reused/weak password without exposing raw secrets to the service.
8. Export and import with clear warnings, confirmation, and cleanup.

## Non-goals for first release
- Claiming byte-for-byte or API-level compatibility with Apple's private services.
- Building a custom cryptographic algorithm.
- Microservices, Kubernetes, or multi-region active-active before measured need.
- Silent autofill across unrelated origins.
- Storing plaintext passwords in analytics, crash reports, logs, or telemetry.

## Delivery gates
No production release until the threat model, cryptographic design review, dependency audit, platform secure-storage review, backup/recovery review, and independent penetration test have been addressed.
