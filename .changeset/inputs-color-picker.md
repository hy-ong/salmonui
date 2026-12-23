---
'@salmonui/inputs': minor
'@salmonui/locales': minor
---

ColorPicker commits, formats and gradients.

- **Breaking:** every pick commits at once. Pass `commitBehavior="confirm"` to keep the Apply and Cancel buttons.
- `gradient` edits CSS `linear-gradient()` values, beside solid colors or alone.
- The `hsb` format, a format select in the panel (`showFormatSwitch={false}` hides it), `showText`, `renderTrigger`, `openOn="hover"`, `renderPanel`, `placement` and `arrow`.
- `ColorArea`, `ColorSlider` and `ColorSwatchPicker` with a `name` take their value, size and disabled state from the `Form`.
