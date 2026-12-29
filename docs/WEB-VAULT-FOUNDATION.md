# Web Vault Foundation

## Delivered slice

- Next.js App Router shell with Arabic RTL as the initial locale and an English LTR toggle.
- Responsive navigation, category filtering, search, selected-item details, local demo-item creation, clipboard feedback, and light/dark appearance.
- Semantic design tokens and system-first typography with Arabic font fallback.
- Keyboard-visible focus states, labeled controls, dialog semantics, reduced-motion support, and mobile/tablet/desktop breakpoints.

## Data and security boundary

This is a UI-only preview backed by in-memory sample data. It has no authentication, persistence, sync, password storage, encryption, autofill, or server connection. Do not enter real credentials. Adding these capabilities requires the security review and separate implementation work.

## Verification

- Unit test command: `npm test` (Node's built-in test runner).
- Build command: `npm run build` (requires Node.js 20.9 or newer).
- Responsive and accessibility checks remain to be run in a browser at the widths in `DESIGN-SYSTEM.md`.
