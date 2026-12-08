---
'@salmonui/data-grid': patch
---

Columns keep the `hidden`, `width` and `pinned` values they were created with when another field recompiles them (a new `header` text, for example), and a changed prop value still applies as runtime state. The column chooser's Reset and `api.resetState()` no longer take written-back values as the definition: after a header change, Reset hides the columns hidden by their definition again, and `resetState()` restores the created widths and pins.
