---
"@salmonui/inputs": patch
"@salmonui/dropdowns": patch
---

TextField, NumberField, MaskedField, ColorField and Combobox keep the field's own surface and text color when the browser autofills them, instead of showing the browser's autofill fill as a block of another color inside the field (most visible in dark).
