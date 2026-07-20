# Accessibility Checklist

Every component in `components/ui/` is checked against this list before
it's considered "done." This isn't theoretical — the Storybook a11y addon
runs axe-core against every story automatically, and the tests query by
ARIA role/name, so a regression here breaks CI, not just a manual review.

## Semantics
- [ ] Uses the correct native/ARIA role for its purpose (`dialog`, `button`, not a `<div onClick>`).
- [ ] Interactive elements are real `<button>` / `<a>` elements, not styled `<div>`s.
- [ ] Headings inside a component are labeled and connected via `aria-labelledby`, not just visually adjacent.

## Keyboard
- [ ] Every interactive element is reachable and operable via keyboard alone.
- [ ] Focus order matches visual/reading order.
- [ ] Modals/dialogs trap focus while open and restore it to the trigger on close.
- [ ] Escape closes dismissible overlays (modals, popovers, menus).

## Focus & Visibility
- [ ] A visible focus indicator exists for all interactive elements (`:focus-visible` in `globals.css`).
- [ ] Focus is never silently lost (e.g. moved to `<body>` after an element unmounts).

## Naming
- [ ] Icon-only buttons have an `aria-label`.
- [ ] Decorative icons/glyphs are `aria-hidden="true"`.
- [ ] Form inputs have an associated, visible `<label>`.

## Motion & Color
- [ ] Animations respect `prefers-reduced-motion`.
- [ ] Color is never the only signal (e.g. errors also get text/icon, not just red).
- [ ] Text/background contrast meets WCAG AA (4.5:1 for body text).

## Verification
- [ ] `npm run storybook` → check the Accessibility panel for each story (axe-core, WCAG 2 A/AA rules).
- [ ] `npm test` passes, including role/name-based queries.
- [ ] Manual pass: tab through the component with a keyboard only, no mouse.
