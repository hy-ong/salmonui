---
'@salmonui/data-grid': patch
---

Enter that raises `onRowClick` from the keyboard is spent on the row click: its default action is cancelled, so a dialog the handler opens no longer receives the same key (its focused close button clicked, its form submitted). The built-in Enter move still runs while selection is on.
