---
'@salmonui/data': patch
---

Data source fixes.

- Writes: a query change no longer aborts a write in flight, identical writes are no longer merged, and settling or rolling back a write touches only its own rows. `Date` values in added and changed rows are sent as epoch milliseconds; they were ISO strings.
- Requests: cached responses decode correctly more than once, reads after `invalidate()` no longer join older requests, a refused batch settles its requests, and lookups share a load without sharing the first caller's abort.
- Paging: tree roots and ranges over several infinite blocks follow the cursor. Live sources keep their rows on facet, group and child reads.
- `expandAll` and `collapseAll` of a remote pivot act on one axis.
- Reference server: a blank `in` entry matches blank cells, a `null` `between` bound is open, and `min` skips blanks.
