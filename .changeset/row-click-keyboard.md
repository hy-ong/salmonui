---
'@salmonui/data-grid': patch
---

`onRowClick` also fires from the keyboard: Enter on a focused data cell (Space too while selection is off) raises it with `source: 'keyboard'`, and `preventDefault()` cancels the Enter move. A click on a button, link or input inside a row no longer raises `onRowClick` (`onCellClick` still fires), and Enter or Space on a focused button inside a cell now reaches the button instead of moving or toggling the selection. While `onRowClick` is bound, data rows carry `data-clickable` with `cursor: pointer`. `getRowProps` accepts `aria-label`, `aria-labelledby` and `aria-describedby` for the row (new `DataGridRowAttributes` type). The new `loading` prop shows the loading indicator and `aria-busy` declaratively from the first render, the server render included; it sets the same flag as `api.setLoading()`, and the later of the two wins.
