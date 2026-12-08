---
'@salmonui/data-grid': patch
---

`renderPager` receives `totalKnown`: `false` while a remote total is unknown (as `getPageInfo().totalKnown`), when `pageCount` is the current page and `totalRowCount` is 0.

Frozen rows (`stickyRows`, `stickyBottomRows`) no longer cover or hide behind the sticky added rows of editing (`showNewRow`, added unsaved rows): the frozen top rows stick below the top added rows, the frozen bottom rows above the bottom ones.
