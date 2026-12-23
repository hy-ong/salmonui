---
'@salmonui/inputs': patch
---

Input fixes.

- Controlled Checkbox, Switch, Radio, RadioGroup, CheckboxGroup and Rating keep their selection through a form reset. A group with a disabled first option validates and takes focus, an empty CheckboxGroup reaches the schema as `[]`, and a submit replayed after async rules keeps its submitter.
- NumberField: a read-only field no longer rounds or clamps on blur, and a value set while the field is focused replaces an unedited draft. MaskedField: a required, focused and empty field is invalid, and Enter no longer deletes the selected text. Fields named by `form` outside their form follow its reset.
- ColorPicker honors `required`, and a drag calls the callbacks of the latest render. Slider and SignaturePad report the reason `reset`. SignaturePad draws its value under StrictMode.
- FileUpload keeps its queue moving when an uploading file is removed, and `accept="*/*"` accepts every file. Speech input reports a final transcript that equals the interim one.
- Server errors stay with a `FormList` row that moves.
