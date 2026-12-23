---
'@salmonui/inputs': minor
'@salmonui/locales': minor
---

Text field additions.

- **Breaking:** `OtpField` has 6 cells by default (was 4). Pass `length={4}` for the previous count.
- `SearchField` is a `TextField` with an attached search button.
- `TextField` and `TextArea`: `variant`, `warning`, `onEnterPress` and a count rule. `TextField` also takes addons, `showCount` and a controlled password reveal. `MaskedField`, `ColorField` and `OtpField` take `variant` and `warning`, `MaskedField` addons, and `OtpField` a separator and a `transform` function.
- `NumberField`: `stringMode` for exact decimal strings, custom formatters, `onStep` and side buttons. Enter now rounds and clamps the typed value, as blur does.
