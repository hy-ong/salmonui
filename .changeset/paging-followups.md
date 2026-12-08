---
'@salmonui/data-grid': patch
---

Follow-up fixes for remote paging and editing:

- While a remote total is not known yet, the pager info reads "Page 3" instead of "3 of 3 pages", Next stays enabled (the page is requested as given), the page field is not capped, and the page change announces "Page 3".
- Query props that change in the same render (filters with the page, a sort with filters) read the data source once; `engine.batch()` now reads a remote source once for the query changes made inside it. A controlled app passing back the filters of a filter row change no longer re-reads the source and aborts the first read.
- Row numbers follow the rows shown: while the next remote page loads, or after its read fails and the rows stay, they keep their page's numbers. New `snapshot.data.paging`: the page of the current rows when the source pages.
- Rows added at the bottom in editing stay above the footer aggregate rows and the data error bar instead of covering them.
