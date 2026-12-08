---
'@salmonui/data-grid': patch
---

The adaptive (narrow) Data Grid pager keeps the page-size select's accessible name: its "Rows per page" label is now visually hidden instead of removed with `display: none`, which had left the select unnamed for screen readers.
