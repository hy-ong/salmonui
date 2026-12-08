---
'@salmonui/data-grid': patch
---

`refresh({ silent: true, force: true })` re-reads without the loading indicator even while a read of the same query is in flight: that read is aborted and issued again, so a refresh after a save no longer gets rows from a read that started before it. `silent` alone keeps reusing that read, for polling.
