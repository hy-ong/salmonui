---
'@salmonui/data-grid': patch
'@salmonui/navigation': patch
'@salmonui/locales': patch
---

The pagers can show a "Go to page" field: `paging.pageJump` on the Data Grid and `pageJump` on the standalone `Pager`. Type a page and press Enter, or leave the field, to go there; a number past the ends is clamped to the first or last page, and Escape or text that is not a number restores the current page. The jump raises one `onBeforePageChange` / `onPageChange` pair with `source: 'keyboard'` and keeps focus in the field. Its label is the new `goToPage` locale key ("Go to page") of `dataGrid` and `pager`, translated in every locale of `@salmonui/locales`.
