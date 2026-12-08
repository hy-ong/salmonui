---
'@salmonui/data-grid': patch
---

With paging, a sort, filter or search change scrolls the body back to the first row once the new rows are ready, also when the grid is already on page 1 (it used to scroll only when the page changed). `refresh({ page })` scrolls back as well, even on the current page; `refresh()` without a page keeps the scroll position.
