---
'@salmonui/buttons': minor
'@salmonui/locales': minor
---

New button families, and tags outside a group.

- `Icon` (`@salmonui/buttons/icon`) sizes, spins, rotates and names a custom SVG or SVG component. It ships no icon set.
- `FloatingButtonGroup` and `BackToTop` (`@salmonui/buttons/floating-button`): a stack of floating buttons, always shown or opened by click or hover, and a button that appears after scrolling, with an optional progress ring (`showProgress`).
- **Breaking:** a `Tag` outside a `TagGroup` is an inline `span` label, not a `div` with the `row` role. It takes `color`, `variant`, `size`, `href` and an `onClose` button. `TagGroup` takes `variant` and `removeIcon` for its tags.
