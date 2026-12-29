# Independent Cryptographic Review Package

Status: preparation checklist only. No external reviewer has been engaged or has approved this design.

## Review objective

Determine whether the proposed vault key hierarchy, password-based key derivation, authenticated encryption, recovery model, device enrollment, sync/replay handling, and stated privacy boundary are sound enough to freeze as a versioned protocol. The review must be performed by an independent cryptography/security reviewer who did not author the design.

## Materials to review

- [Cryptographic Protocol Draft](CRYPTOGRAPHIC-PROTOCOL-DRAFT.md)
- [Security Threat Model](THREAT-MODEL.md)
- [Product Architecture](PRODUCT-ARCHITECTURE.md)
- [Architecture Decisions](agent/DECISIONS.md)

The current web app is only an in-memory demo. There is no production cryptographic implementation to audit.

## Required reviewer scope

1. **Key hierarchy:** master password, Argon2id-derived KEK, random vault DEK, device-local wrapping, recovery envelope, key separation and rotation.
2. **KDF safety:** Argon2id version, parameter calibration, denial-of-service bounds, cross-platform password byte encoding, Unicode handling and migration.
3. **AEAD correctness:** XChaCha20-Poly1305 usage, nonce generation/uniqueness assumptions, AAD domain separation, ciphertext/tag framing, failure handling and key lifetime.
4. **Serialization:** canonical deterministic encoding, duplicate/unknown fields, parser limits, version negotiation and downgrade resistance.
5. **Recovery:** entropy and encoding of recovery material, display/storage UX, rotation, lost-device and forgotten-password behavior, and whether any server-side recovery path weakens the threat model.
6. **Device security:** OS secure-storage assumptions and backup/restore behavior on Android, iOS, macOS, Windows and Linux.
7. **Sync integrity:** replay, rollback, stale cursor, concurrent edit, restore and revoked-device behavior.
8. **Privacy claims:** server-visible metadata, traffic analysis, account/device linkage, item count and size leakage. Define precisely what “zero knowledge” may and may not mean.
9. **Implementation guidance:** vetted library selection, zeroization limitations, side-channel concerns, test vectors, fuzzing and cross-platform conformance.
10. **Out-of-scope blockers:** shared-group key agreement, membership changes, revocation, forward secrecy and recipient authentication must remain disabled until separately reviewed.

## Questions requiring explicit answers

- Is the proposed key hierarchy cryptographically sound, and are any keys reused across incompatible purposes?
- Are Argon2id parameters and bounds appropriate for the slowest supported device while resisting offline guessing?
- Is the password-to-byte conversion deterministic and compatible across all supported runtimes?
- Is the selected AEAD and nonce strategy safe under expected per-key message volume and backup/restore rollback?
- Does the AAD encoding unambiguously bind protocol, vault, item, type and revision?
- Can malformed or attacker-controlled envelope parameters cause excessive memory/CPU allocation?
- Does recovery create an unintended weaker route to the DEK?
- Can server rollback, replay or device revocation result in undetected stale state?
- Which metadata remains visible to the service and network observers?
- What protocol changes, test vectors and implementation controls are mandatory before production?

## Required deliverables from reviewer

- Written review with methodology, scope, assumptions and limitations.
- Findings classified by severity, with reproducible evidence and remediation guidance.
- Explicit decision for each unresolved item in section 11 of the protocol draft.
- Approved, versioned protocol specification or a clear rejection/rework decision.
- Test-vector definitions covering valid and invalid cases.
- Follow-up review of remediations before the production cryptography gate is lifted.

## Release gate

Production encryption remains blocked until all of the following are true:

- [ ] Independent reviewer and review scope are recorded.
- [ ] All critical/high findings are fixed and independently rechecked.
- [ ] Protocol decisions and compatibility rules are frozen.
- [ ] Cross-platform test vectors pass on every supported implementation.
- [ ] Parser fuzzing, tamper tests, recovery tests and rollback tests pass.
- [ ] Threat model and user-facing security claims are updated to match actual behavior.
- [ ] A separate implementation review and penetration test are completed.

## Explicit non-claims

This package does not mean that a review has occurred, that the candidate design is secure, that the application is zero-knowledge, or that any production encryption exists. Do not enter real credentials into the current demo.
