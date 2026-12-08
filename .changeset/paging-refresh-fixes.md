---
'@salmonui/data-grid': patch
---

Paging and refresh fixes for server data:

- A remote source's page can be set before its first result (a controlled `paging.page`, `paging.syncUrl`, `goToPage`, next): until the total arrives the page is requested as given, `getPageInfo()` reports `totalKnown: false`, the pager hides the item count, the last page button and the `'all'` size, and going to the last page is rejected with `pageCountUnknown`. When the total ends before the requested page, the grid goes to the last page and raises `onPageChange` (`source: 'api'`). A controlled `paging.page` set back to 1 now applies, and the `syncUrl` page is applied before the first read, so the source is read once.
- A page change scrolls the body back to the first row once the new rows are ready; the horizontal position stays. Refreshes and `restoreState` scroll positions are kept.
- `api.refresh({ page })` re-reads from that page in one read (with paging it raises `onPageChange`; with infinite scroll `page: 1` reloads from the start). `api.refresh({ silent: true })` polls without the loading indicator or `aria-busy`, keeps the rows when the read fails (`onError` still fires) and reuses a read of the same query still in flight.
- Changing the sort now returns to page 1, like filters and search, and a sort, filter or search change on a later page reads the source once instead of twice.
- A `sorting`, `filtering` or `search` prop change that returns to page 1 raises `onPageChange` (`source: 'api'`), so a page kept in the URL stays in step.
