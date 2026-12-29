# Cryptographic Protocol — Review Draft (Not Approved)

Status: design proposal for independent review. This document is not an implementation specification and does not authorize production use.

## 1. Security boundary and goals

The server must never receive plaintext vault item content, the master password, a derived key, a recovery key, or a device-local wrapping key. The unlocked client is trusted with plaintext while in use; a compromised unlocked endpoint can expose it. Account authentication and vault decryption are separate protocols.

The server may still observe account identifiers, device records, envelope sizes, item counts if represented in metadata, sync timing, IP/network metadata, and sharing relationships. “Zero knowledge” must not be claimed without defining and testing this leakage boundary.

## 2. Proposed key hierarchy

- **Master password:** user-entered secret. It is never transmitted or logged.
- **Vault salt:** 16 random bytes generated client-side for each vault and stored in the public KDF envelope.
- **KEK:** a 32-byte key derived from the master password with Argon2id v=19. KDF parameters are versioned and stored with the envelope. The exact memory, time, and parallelism costs are intentionally unresolved until representative-device benchmarks and an independent review.
- **Vault DEK:** a random 32-byte data-encryption key generated on the client. It encrypts vault records; it is not derived from the password.
- **Device-local wrapping key:** generated per device and protected by the platform secure-storage facility. It wraps the DEK for local unlock after device authentication. It must not be exported to the service.
- **Recovery key:** optional, client-generated, high-entropy recovery material. If enabled, it creates a separate DEK recovery envelope. It is shown once and is never uploaded in plaintext. Loss of both the master password and recovery material means the vault is unrecoverable; no silent server escrow is permitted.

Password encoding/Unicode normalization, recovery-key presentation/encoding, and device enrollment UX require cross-platform compatibility decisions before protocol freeze. Do not trim or case-fold a master password.

## 3. Candidate cryptographic constructions

| Purpose | Candidate | Status |
|---|---|---|
| Password KDF | Argon2id v=19, 16-byte random salt, 32-byte output | Candidate; parameters require benchmark/review |
| Vault item encryption | XChaCha20-Poly1305, 32-byte key, 24-byte nonce, 16-byte tag | Candidate; independent review required |
| DEK password envelope | Same AEAD under the KEK with a fresh nonce | Candidate |
| Device-local DEK envelope | AEAD under an OS-protected per-device key | Candidate; native API behavior must be reviewed per platform |
| Shared-group key wrapping | Not selected | Blocked on recipient/device key agreement and revocation design |
| Recovery envelope | Same AEAD under a high-entropy recovery key, separate nonce and AAD domain | Candidate; recovery UX and entropy encoding require review |

Use maintained implementations only. The RustCrypto Argon2 documentation distinguishes key derivation (hash_password_into) from password-hash verification; do not use a PHC password hash as an encryption key. The RustCrypto chacha20poly1305 crate documents XChaCha20-Poly1305 and its 24-byte nonce. These references inform the candidate only; they are not an independent security endorsement.

References:
- https://docs.rs/argon2/latest/argon2/
- https://docs.rs/chacha20poly1305/latest/chacha20poly1305/

## 3.1. Candidate data-flow diagrams

### Vault creation and sync boundary

```mermaid
flowchart LR
  Password[Master password] --> KDF[Argon2id KDF]
  Salt[Random vault salt] --> KDF
  KDF --> KEK[Key-encryption key]
  RandomDEK[Random vault DEK] --> Wrap[AEAD key envelope]
  KEK --> Wrap
  Wrap --> WrappedDEK[Encrypted DEK envelope]
  RandomDEK --> ItemAEAD[AEAD item encryption]
  PlainItems[Local item plaintext] --> ItemAEAD
  ItemAEAD --> CipherItems[Encrypted item envelopes]
  WrappedDEK --> Server[(Service stores ciphertext)]
  CipherItems --> Server
  KEK -. never transmitted .-> Server
  RandomDEK -. never transmitted .-> Server
```

### Unlock on an authorized device

```mermaid
sequenceDiagram
  participant User
  participant Client as Authorized client
  participant OS as OS secure storage
  participant Service
  User->>Client: Enter master password
  Client->>Service: Fetch encrypted envelopes
  Service-->>Client: KDF metadata and encrypted DEK / items
  Client->>Client: Derive KEK locally
  Client->>Client: Authenticate and unwrap DEK locally
  Client->>OS: Store or unlock device-local DEK envelope
  Client->>Client: Decrypt selected item in memory
  Note over Client,Service: No plaintext password or key is sent to the service
```

These diagrams describe the candidate only. They do not cover the unresolved shared-group key agreement or establish a zero-knowledge guarantee.

## 4. KDF envelope

Proposed fields:
- format_version
- kdf_id (fixed identifier for Argon2id)
- kdf_version
- memory_cost_kib
- time_cost
- parallelism
- salt (16 bytes)
- wrap_aead_id
- wrap_nonce (24 bytes for the candidate XChaCha construction)
- wrapped_vault_dek (ciphertext plus authentication tag)

The client must reject unknown versions, unsupported algorithms, malformed lengths, and KDF parameters outside a conservative, reviewed upper/lower bound before allocating memory. KDF parameters must be calibrated on the slowest supported device class; never silently downgrade a stored envelope. Upgrades create a new envelope after successful unlock.

## 5. Item envelope and authenticated context

Each record is encrypted independently under the vault DEK. Proposed fields:
- format_version
- vault_id
- item_id
- item_type
- revision
- aead_id
- nonce
- ciphertext_and_tag

Associated data must bind at least the protocol version, vault ID, item ID, item type, and revision using a deterministic, unambiguous encoding (candidate: deterministic CBOR). This prevents ciphertext substitution across items, vaults, types, and revisions. Do not put secrets or plaintext search indexes in AAD or server-visible metadata.

Nonce policy: generate a fresh 24-byte nonce from the platform CSPRNG for every encryption under a given key. Never derive nonces from timestamps, item IDs, counters that can roll back, or random values from a non-cryptographic PRNG. Define and test collision monitoring/rotation limits before production. Authentication failure must fail closed and must not return partial plaintext.

## 6. Device enrollment and revocation

1. A new device generates its device-local wrapping key inside the OS secure-storage boundary.
2. The user authenticates to the Momken account using the separate account authentication protocol.
3. The user unlocks the vault using the master password or approved recovery flow; the server only returns encrypted envelopes.
4. The client verifies the envelope, decrypts the DEK locally, then creates a device-local DEK envelope.
5. Device inventory and approval state are updated only after explicit user confirmation.
6. Revocation blocks future account access and sync for that device and removes its active envelope. It cannot erase plaintext, keys, or exports already copied by a previously authorized or compromised device.

A device's local secure-storage key must never be uploaded. Re-enrollment and recovery after losing all trusted devices must be specified separately from ordinary account password reset.

## 7. Recovery and password change

- Password change: after successful local unlock, derive a new KEK with a new salt and create a new DEK envelope. Item ciphertext need not be re-encrypted if the DEK remains unchanged.
- Recovery: an explicit opt-in recovery key creates a separate envelope for the same DEK. The service stores only the encrypted recovery envelope; it cannot reconstruct the recovery key.
- Account password reset must not imply vault recovery. If no valid DEK envelope can be decrypted, the vault remains inaccessible.
- Recovery-key rotation requires an unlocked vault, creation and verification of a new envelope, then deletion of the old envelope after the user confirms they have safely stored the new key.

## 8. Sync, replay, and conflict handling

The server stores opaque encrypted operations and monotonic per-vault sequence/cursor metadata. Every operation has a random idempotency identifier and binds the vault/item/revision in authenticated data. The server rejects duplicate operation IDs and stale/replayed revisions where policy permits, but client-side authentication remains mandatory. Conflicts must preserve recoverable encrypted copies; never resolve conflicts by decrypting on the server.

The protocol must define how a restored backup handles old cursors, how device revocation affects in-flight operations, and how rollback of server metadata is detected. These are open review items.

## 9. Sharing

Sharing is not approved in this draft. Before implementation, define:
- Recipient key discovery and authentication.
- A reviewed public-key envelope construction compatible with supported platform keystores.
- Group key rotation and re-enveloping on membership changes.
- Permission semantics and downgrade prevention.
- Forward-secrecy limitations and the fact that revocation cannot erase already copied data.

Do not ship group sharing or claim revocation guarantees until these decisions and tests are complete.

## 10. Required verification before implementation approval

- Fixed, versioned test vectors for KDF and AEAD envelopes.
- Cross-platform test vectors for password encoding and envelope serialization.
- Wrong-password, wrong-key, altered nonce, altered ciphertext, altered tag, altered AAD, cross-vault substitution, cross-item substitution, truncation, malformed version, and oversized-parameter tests.
- Fuzzing for envelope parsers and deterministic serialization.
- Nonce generation and key-rotation policy review.
- Backup/restore, password-change, device-loss, device-revocation, and interrupted-upgrade tests.
- Side-channel and memory-clearing review; minimize plaintext lifetime and zeroize key material where supported.
- Independent cryptographic review by a qualified external reviewer before any production use.

## 11. Explicit unresolved decisions

1. Final Argon2id parameters per supported device class and safe bounds.
2. Master-password Unicode byte normalization policy and cross-platform test vectors.
3. Final deterministic envelope serialization and canonicalization library.
4. Device-local secure-storage guarantees and backup behavior on Android, Apple platforms, Windows, and Linux.
5. Recovery-key encoding, entropy, display, and storage guidance.
6. Shared-group recipient key agreement and rotation.
7. Server rollback detection and encrypted backup format.
8. Independent reviewer, scope, and review date.

**Gate:** This document is a candidate design only. Do not implement production encryption, migrate real data, or advertise a zero-knowledge guarantee until all unresolved critical decisions are reviewed, the protocol is frozen, test vectors pass on every supported platform, and independent review findings are resolved.
