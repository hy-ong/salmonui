---
'@salmonui/core': patch
---

Core fixes.

- `LocaleProvider`: `undefined` entries of a component's `localeText` keep the provider's text.
- Parsing: numbers typed with the locale's decimal symbol parse for formats without fraction digits, historical time zone offsets keep their seconds, `min`, `max` and `range` rules compare ISO dates with ISO bounds, and an ISO year is accepted as a date.
- Trees ignore late responses for old data and load expanded nodes that arrive later.
- A lazily loaded part that failed to load is requested again on the next use, instead of staying off until a reload.
- Cleanup functions returned by callback refs run, and refs are no longer detached on every render.
- The duplicate core warning reports the installed version.
