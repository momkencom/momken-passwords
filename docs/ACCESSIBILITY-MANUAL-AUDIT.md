# Web Vault Manual Accessibility Audit

Status: **NOT RUN — requires a real browser and assistive technology.**

This checklist is an execution record, not evidence that the checks have passed. Automated Playwright coverage is useful regression protection but does not replace manual keyboard, screen-reader, zoom, or high-contrast testing.

## Scope

- Web Vault routes and interactive states available in the current demo.
- Arabic RTL and English LTR.
- Desktop keyboard and screen-reader operation, plus mobile touch target review.
- No real credentials or sensitive data. Use only synthetic demo records.

## Required environment

Record the exact versions before testing:

| Item | Required record |
| --- | --- |
| Operating system | Name and version |
| Browser | Name and exact version |
| Screen reader | Name and exact version, or N/A |
| Display | Resolution and scaling |
| Test date | YYYY-MM-DD |
| Tester | Name or reviewer identifier |

Recommended coverage:
- Windows: current Firefox or Chrome with NVDA.
- macOS: Safari with VoiceOver.
- Android: Chrome with TalkBack for touch exploration and mobile navigation.
- iOS: Safari with VoiceOver where an iOS device is available.

## Execution checklist

For each item, record **Pass**, **Fail**, or **Not tested**, and include reproducible evidence for failures.

### 1. Keyboard-only operation

- [ ] Every interactive control is reachable using Tab and Shift+Tab.
- [ ] Focus order follows the visual and task order in both RTL and LTR.
- [ ] Focus indicators remain clearly visible in normal and forced-colors modes.
- [ ] Enter and Space activate controls according to their native semantics.
- [ ] Escape closes dismissible dialogs and returns focus to the invoking control.
- [ ] No keyboard trap exists; users can leave every dialog and region.
- [ ] Skip navigation moves focus to the main content target.
- [ ] Search, category filters, forms, generator options, and item actions are operable without a pointer.

### 2. Screen-reader semantics and announcements

- [ ] Page title and primary landmark are announced correctly.
- [ ] Navigation landmarks, headings, and page hierarchy are meaningful.
- [ ] Current navigation item is announced as current.
- [ ] Buttons, links, inputs, and checkboxes expose correct role, name, and state.
- [ ] Dialog name and modal state are announced on opening.
- [ ] Dialog contents are read in a useful order; focus is contained while modal.
- [ ] Closing a dialog restores focus to the invoking control.
- [ ] Form labels, required state, validation errors, and help text are associated.
- [ ] Search and filter result changes are discoverable without excessive announcements.
- [ ] Password generator controls and generated result have meaningful accessible names.
- [ ] Decorative icons are hidden from assistive technology; meaningful icons have text alternatives.

### 3. Zoom, reflow, and text

- [ ] At 200% browser zoom, content remains usable without loss of functionality.
- [ ] At 400% zoom / 320 CSS-pixel viewport, content reflows without two-dimensional scrolling except for content that inherently requires it.
- [ ] Text can be resized to 200% without clipping, overlap, or hidden controls.
- [ ] Long Arabic and English labels, names, and error messages wrap without breaking layout.
- [ ] RTL reading order, punctuation, mixed-direction strings, and focus order remain coherent.

### 4. Contrast and visual preferences

- [ ] Text and essential UI boundaries meet WCAG 2.2 AA contrast requirements.
- [ ] Focus indicators and selected states remain visible in forced-colors mode.
- [ ] Information is not conveyed by color alone.
- [ ] Increased contrast and reduced-motion preferences do not hide content or controls.
- [ ] Light and dark themes preserve readable contrast.

### 5. Touch and mobile

- [ ] Common interactive targets meet the project's 44-by-44 CSS-pixel target policy where applicable.
- [ ] Adjacent controls can be activated without accidental neighboring activation.
- [ ] Touch exploration exposes the correct accessible name, role, and state.
- [ ] Portrait and landscape layouts preserve access to all core demo interactions.

## Defect record

For every failure, capture:
- Checklist item and route/state.
- Browser, OS, assistive technology, and versions.
- Language and direction (Arabic RTL or English LTR).
- Exact reproduction steps.
- Expected and actual behavior.
- Screenshot or short recording where appropriate, with synthetic data only.
- Severity, owner, fix commit, and retest result.

## Sign-off

| Area | Result | Evidence / issue |
| --- | --- | --- |
| Keyboard-only | Not tested | Awaiting manual run |
| Screen reader | Not tested | Awaiting assistive technology |
| 200% / 400% zoom | Not tested | Awaiting manual run |
| Contrast / forced colors | Not tested | Automated coverage exists; manual confirmation pending |
| Touch / mobile | Not tested | Awaiting device testing |

**Exit criterion:** all applicable checks pass in at least one supported desktop screen-reader combination and one mobile screen-reader combination, with failures fixed and retested. Any unavailable platform must be explicitly listed as not tested. Do not mark this audit complete from automated CI results alone.
