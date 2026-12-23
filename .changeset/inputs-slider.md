---
'@salmonui/inputs': minor
'@salmonui/locales': minor
---

Slider marks, thumbs and value label.

- **Breaking:** `Slider` fills its track by default. Pass `fill={false}` for no fill, which now also removes the fill of a range.
- **Breaking:** the value label shows on hover, while dragging and on keyboard focus. Pass `valueLabel={{ show: 'never' }}` to turn it off.
- An array value of any length renders a thumb per entry, and `editable` lets the user add and remove them; `thumb` in the change details is therefore any `number`. Also `marks`, `step={null}` to stop only at the marks, `dots`, `reverse` and `draggableRange`.
