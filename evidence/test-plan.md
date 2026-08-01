# Prototype test plan

## Functional tests

| ID | Test | Expected result |
|---|---|---|
| F01 | Open and close mobile menu | Menu visibility and `aria-expanded` update correctly |
| F02 | Toggle account balance | Balance is replaced with dots and button label changes |
| F03 | Filter transactions | Table shows only selected direction and updates count |
| F04 | Search transactions | Matching rows remain visible; empty state appears when needed |
| F05 | Submit incomplete transfer | Inline errors appear and focus moves to first invalid field |
| F06 | Submit valid transfer | Review modal displays chosen values; no network request occurs |
| F07 | Submit contact form | Invalid fields show errors; valid submission shows status message |
| F08 | Open FAQ | One accordion panel opens at a time |
| F09 | Extend session | Timer resets to 10:00 and toast confirms the action |

## Responsive tests

- Desktop: 1440 x 1000, Chrome/Edge/Firefox/Safari.
- Tablet: 768 x 1024, navigation collapses and grid content reflows.
- Mobile: 390 x 844, single-column layout, horizontally scrollable table and touch-sized controls.

## Accessibility checks

- Navigate all controls using Tab, Shift+Tab, Enter, Space and Escape.
- Confirm visible focus indicators are never obscured.
- Confirm every form control has an explicit label and error message.
- Confirm modal focus begins on Close and returns to the initiating control.
- Confirm page remains usable with browser zoom at 200%.
- Confirm reduced-motion preference disables non-essential animation.
