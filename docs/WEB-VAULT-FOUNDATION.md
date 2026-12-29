# Web Vault Foundation

## Delivered slice

- Next.js App Router shell with Arabic RTL as the initial locale and an English LTR toggle.
- Responsive navigation, category filtering, search, selected-item details, local demo-item creation, clipboard feedback, and light/dark appearance.
- Semantic design tokens and system-first typography with Arabic font fallback.
- Keyboard-visible focus states, labeled controls, dialog semantics, reduced-motion support, and mobile/tablet/desktop breakpoints.

## Data and security boundary

This is a UI-only preview backed by in-memory sample data. It has no authentication, persistence, sync, password storage, encryption, autofill, or server connection. Do not enter real credentials. Adding these capabilities requires the security review and separate implementation work.

## Verification

- Unit test command: `npm test` (Node's built-in test runner). The local password generator has deterministic tests for enabled character groups, required group coverage, invalid input, and rejection sampling.
- Browser E2E command: `npm run build && npm run test:e2e`. The Playwright Chromium suite has 5 passing tests covering RTL/LTR, search, responsive widths from 320px to 1600px, demo-item create/edit/delete, generator dialog behavior, local settings, and Security / Devices disclosure panels.
- Build command: `npm run build` (requires Node.js 20.9 or newer).
- Security Center, Devices, and Settings have honest demo-state panels; settings controls for theme and language are functional locally. The password generator uses the browser CSPRNG and is never persisted.
- Demo items can be created, edited, and deleted in page memory. Native HTML dialogs provide browser-managed modal focus and Escape behavior.
- Responsive and accessibility checks remain to be run in a browser at the widths in `DESIGN-SYSTEM.md`.
