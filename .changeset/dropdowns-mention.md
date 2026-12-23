---
'@salmonui/dropdowns': minor
---

Mention inserts the value.

- **Breaking:** picking a suggestion in a text field inserts the trigger, the item's value and a space (`@value `) instead of the label. A custom `getInsertText` gets the trigger character and the space around its text too. For the previous text pass `keepChar: false` and `suffix: ''` in the trigger, and a `getInsertText` that returns the label to `Mention`. Editor targets keep the label.
- `validateSearch`, `renderPopup`, `placement`, `onPopupScroll` and `onScrollToEnd`.
