---
'@salmonui/inputs': patch
---

Screen readers hear that a `FileUpload`, `Slider` or `SignaturePad` is required. Their focusable parts are a button, a slider and an image, roles that take no `aria-required`, and the native `required` sat on the hidden file input, so the requirement (and the asterisk of `requiredMark`) was never announced. While the field is required (`required`, a `required` rule, or `requiredMark` on FileUpload) the control's description now starts with the required message (`localeText.validationRequired`, "This field is required."), left out while the field error already shows it.
