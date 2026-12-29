# Momken Passwords — Design System

Design direction: calm, precise, trustworthy, platform-aware. Inspired by the clarity and interaction quality of native Apple software without copying proprietary assets, icons, wording, or exact layouts.

## Product UX principles
- Vault content first: the user's credentials are the primary content, not decorative dashboards.
- Clear hierarchy: search, category navigation, item list, and selected item details.
- Direct manipulation with explicit confirmation for destructive or security-sensitive actions.
- Motion communicates state and continuity; never use animation to delay access to core tasks.
- Use native platform controls and conventions where they improve familiarity and accessibility.
- Avoid visual noise, gratuitous gradients, excessive cards, and ornamental security scores.

## Visual language
- Surfaces: neutral, layered, restrained; use translucency only where contrast remains robust.
- Primary accent: restrained blue for primary actions and focus; semantic green/amber/red reserved for security states.
- Typography: system font stack per platform; support Arabic with a tested Arabic UI font fallback. Maintain readable line-height and numerals.
- Density: comfortable on mobile; compact but breathable on tablet and desktop.
- Shape: moderate corner radii, subtle separators, minimal elevation.
- Icons: consistent outline icon family or platform-native symbols; no Apple proprietary glyph assets.

## Semantic tokens (initial values; validate in rendered UI)
| Token | Light | Dark | Use |
|---|---|---|---|
| background | #F6F6F8 | #111214 | App canvas |
| surface | #FFFFFF | #1B1D20 | Lists and panels |
| surface-elevated | #FFFFFF | #24272B | Menus and dialogs |
| foreground | #17181B | #F4F5F6 | Primary text |
| secondary | #686B73 | #A4A8B0 | Supporting text |
| border | #E3E5E9 | #30343A | Separators |
| accent | #2563EB | #7AA7FF | Primary action/focus |
| success | #16834A | #4CC38A | Healthy security state |
| warning | #A65B00 | #F2B45C | Caution |
| danger | #C33131 | #FF7777 | Critical finding |

Use semantic tokens, not literal values scattered through components. Verify contrast against WCAG 2.2 AA before release.

## Layout and navigation
- Mobile: top app bar with title/search, scrollable category sections, single-column item list, full-screen detail/edit flows, bottom navigation only if it reduces navigation cost.
- Tablet: navigation rail or sidebar plus list/detail split view.
- Desktop: three-column layout where space allows — category sidebar, credential list, detail pane. Collapse gracefully at narrower widths.
- Web: same information architecture with responsive breakpoints and keyboard navigation.
- RTL: mirror structural navigation and directional affordances, not brand marks or non-directional icons.

## Responsive breakpoints
- Compact: 320–599 px.
- Medium: 600–839 px.
- Expanded: 840–1199 px.
- Wide: 1200 px and above.
Test 320–375, 390–430, 768, 1024–1440, and wide desktop layouts.

## Core components
- VaultSearch: instant search, clear action, keyboard shortcut on desktop.
- CategoryNavigation: All, Passkeys, Codes, Wi-Fi, Shared, Security, Recently Deleted.
- CredentialRow: title, username/domain, type icon, optional status indicator; never expose password in list.
- CredentialDetail: masked secret by default, reveal/copy with timed feedback, edit, delete, history if supported.
- SecretField: show/hide, generate, copy, strength guidance, accessible labels.
- PasswordGenerator: configurable length and character classes with a clear default.
- SecurityFindingRow: concise finding, severity, remediation action; no shame-based language.
- GroupMemberList: clear role and access level; invite/revoke confirmation.
- EmptyState: explain next useful action; never show a dead end.
- Dialog/Sheet: accessible focus management, escape dismissal where safe, explicit destructive labels.
- Toast/InlineFeedback: success, failure, pending, offline and retry states.

## Interaction and motion
- Use spring motion for sheets and direct-manipulation transitions only where platform-native behavior supports it.
- Keep common transitions short and interruptible; avoid motion on every list row.
- Provide reduced-motion mode and respect OS preference.
- Never hide essential controls behind hover.
- Support keyboard navigation, visible focus, screen readers, and minimum 44x44 pt touch targets (or platform-equivalent guidance).
- Clipboard copy gives immediate feedback and supports configurable auto-clear where platform permits.

## Accessibility and localization
- Full Arabic RTL and English LTR from the first design-system implementation.
- Set locale and direction at the document/app root; use logical layout properties.
- Isolate URLs, domains, usernames, codes, and mixed-direction identifiers.
- Do not mirror security icons or non-directional symbols.
- Support dynamic text sizing, screen readers, keyboard, switch access, and high contrast.
- All validation errors are programmatically associated with fields.
- Security states are communicated with text and iconography, never color alone.

## Key journeys to design and test
1. First launch → create vault → explain recovery choices.
2. Add login → generate password → save.
3. Search → inspect → reveal/copy → auto-lock.
4. Autofill from matching app/site → confirm exact account.
5. Add TOTP → display rotating code → copy.
6. Create shared group → invite → accept → revoke.
7. Security finding → remediation.
8. Import/export → confirm sensitive operation.
9. Offline use → queued sync → conflict resolution.
10. Device lost → revoke device → recover on replacement.

## Required UI states
Every data-driven screen must define loading, empty, populated, error, offline, stale, permission-denied, success, and disabled states where applicable.
