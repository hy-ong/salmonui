---
'@salmonui/data-grid': patch
'@salmonui/locales': patch
---

DataGrid: toolbar items take `loading` (a busy ring in the icon slot, `aria-busy` and `aria-disabled`, activation ignored, disabled in the overflow menu), and `columnChooser.showResetButton` adds a Reset button that returns the listed columns to the visibility of their definition (`hidden`); new locale key `resetColumns`.
Locales: `resetColumns` in every locale; zh-Hant uses 欄位 / 選擇欄位 / 搜尋欄位 for the column chooser, and the one-character column chooser labels of zh-Hans, yue, yue-Hans, ja and ko are replaced.
