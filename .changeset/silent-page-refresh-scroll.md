---
'@salmonui/data-grid': patch
---

With paging, `refresh({ page, silent: true })` scrolls the body back to the first row once the new rows arrive; it used to scroll the old rows to the top as soon as the read started.
