---
'@salmonui/buttons': minor
'@salmonui/calendars': minor
'@salmonui/charts': minor
'@salmonui/chat': minor
'@salmonui/core': minor
'@salmonui/data-grid': minor
'@salmonui/dropdowns': minor
'@salmonui/editors': minor
'@salmonui/gantt': minor
'@salmonui/inputs': minor
'@salmonui/layout': minor
'@salmonui/navigation': minor
'@salmonui/notifications': minor
'@salmonui/overlays': minor
'@salmonui/query-builder': minor
'@salmonui/rich-text': minor
'@salmonui/scheduler': minor
---

`ConfigProvider` (`@salmonui/core/config`) sets component defaults that are not theme or text for a subtree: `size`, `disabled`, field `variant` (`'outlined'`, `'filled'`, `'borderless'`, `'underlined'`), `renderEmpty`, `popupContainer`, `direction` and `spinnerIndicator`. Providers nest and merge entry by entry; a component's own prop wins, then its group or `Form`, then the nearest provider. `useConfig()` returns the merged values. The Config provider docs page lists which components read each setting.
