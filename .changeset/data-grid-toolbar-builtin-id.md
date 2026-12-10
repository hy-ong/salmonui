---
'@salmonui/data-grid': patch
---

DataGrid toolbar: development builds warn once when an item with a built-in id (such as a custom `{ id: 'exportCsv' }`) is activated while nothing serves its command, since such an item is treated as the built-in and stays disabled. The Toolbar page lists the reserved ids and explains why disabled items use `aria-disabled` and keep their tab stop.
