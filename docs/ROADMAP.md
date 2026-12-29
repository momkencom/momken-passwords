# Delivery Roadmap

## Phase 0 — Foundation and security decisions
- [x] Create public repository.
- [x] Define initial product architecture.
- [x] Define initial threat model.
- [x] Define cross-platform design direction.
- [ ] Confirm exact desktop UI strategy and browser-extension rollout.
- [ ] Independent review of cryptographic protocol and recovery model before implementation.
- Exit: architecture decision records, threat model review, accepted data contracts.

## Phase 1 — Design and product skeleton
- [x] Design tokens and component inventory.
- [x] Responsive vault shell: mobile, tablet, desktop, web (initial UI preview; full device verification pending).
- [x] Arabic RTL and English LTR (initial preview; mixed-content audit pending).
- [ ] Navigation, search, empty/loading/error states.
- [x] Keyboard skip-navigation, native-dialog focus entry/restoration, and reduced-motion implementation baseline (automated browser checks; manual screen-reader audit pending).
- [x] Playwright Chromium E2E (5 previously passing tests): search, RTL/LTR, demo CRUD, generator dialog, settings, Security / Devices disclosures, and overflow checks at 320, 375, 430, 768, 1024, 1440, and 1600px.\n- [x] Keyboard skip-navigation and active-panel semantics added with a new browser regression test; latest CI is running.\n- Exit: reviewed prototype and manual screen-reader audit still pending.

## Phase 2 — Vault core
- [ ] Domain models and versioned encrypted envelope.\n- [x] Rust API foundation with Axum, Tokio, SQLx/PostgreSQL health endpoints and isolated unit tests (no vault endpoints or credential persistence).
- [ ] Local encrypted persistence.
- [ ] Key derivation and device key wrapping through vetted libraries/platform APIs.
- [ ] Login, secure note, Wi-Fi, identity and card item types as approved.
- [x] Local cryptographically secure password generator (not persisted).\n- [ ] Password strength estimation.
- [ ] Unit/property tests for serialization, tampering and key lifecycle.
- Exit: local-only vault works without server access; no plaintext at rest outside the unlocked process.

## Phase 3 — Backend foundation and identity
- [x] Rust/Axum API bootstrap with liveness and fail-closed readiness routes.
- [x] Rust formatting, unit tests, and Clippy CI job (first successful run verified).
- [x] Optional SQLx PostgreSQL pool and SELECT 1 readiness dependency check (CI verification pending).
- [ ] Versioned database migrations and schema lifecycle.
- [ ] Versioned account, session, and device data contracts.
- [ ] WebAuthn registration and authentication.
- [ ] Server-side single-use ceremony state, rate limiting and origin validation.
- [ ] Device enrollment, approval, revocation.
- Exit: PostgreSQL-backed API integration tests and account/device lifecycle tests pass.

## Phase 5 — Sync and recovery
- [ ] Account/session model.
- [ ] WebAuthn registration and authentication.
- [ ] Server-side single-use ceremony state, rate limiting and origin validation.
- [ ] Device enrollment, approval, revocation.
- Exit: account and device lifecycle tests pass.

## Phase 4 — Sync and recovery
- [ ] Encrypted sync operations and idempotency.
- [ ] Conflict preservation and recovery.
- [ ] Encrypted backup/export and restore.
- [ ] Device migration and loss recovery.
- Exit: multi-device tests including offline, duplicate, reordered and interrupted sync.

## Phase 6 — Autofill and browser integration
- [ ] Android Autofill Service.
- [ ] iOS AutoFill Credential Provider extension.
- [ ] Browser extension for Chromium.
- [ ] Firefox compatibility.
- [ ] Strict origin matching, phishing tests and explicit fill confirmation.
- Exit: platform-specific integration tests and security review.

## Phase 7 — Security features and sharing
- [ ] TOTP generation and enrollment.
- [ ] Security Center: weak/reused/compromised findings.
- [ ] Privacy-preserving breach-check flow.
- [ ] Shared groups, invitations, roles, revocation and key rotation.
- Exit: group lifecycle and privacy tests pass.

## Phase 8 — Desktop and web completeness
- [ ] Web Vault production hardening.
- [ ] macOS native integrations.
- [ ] Windows secure storage and desktop integration.
- [ ] Linux secure storage integration.
- [ ] Manual keyboard navigation and screen reader audit.
- Exit: release matrix per platform with explicit supported feature set.

## Phase 9 — Import/export and release readiness
- [ ] Importers for approved password manager formats.
- [ ] Encrypted export and clearly warned plaintext export where required.
- [ ] Dependency and supply-chain audit.
- [ ] Penetration test and remediation.
- [ ] Backup/restore and incident-response drills.
- [ ] Store packaging, signing, privacy disclosures and release notes.
- Exit: no unresolved critical/high security findings; platform release gates green.

## Delivery rules
- Implement in small, reviewable increments on GitHub.
- Use official, current documentation through Context7 before coding against frameworks or APIs.
- Keep dependencies minimal (Ponytail full mode); native platform features first.
- Each feature needs tests and documented limitations.
- Never report a platform or feature as complete without a real build and relevant device/browser tests.
- No production deployment or public app-store submission without explicit release approval.
