---
'@salmonui/core': patch
'@salmonui/locales': patch
'@salmonui/data': patch
'@salmonui/export': patch
'@salmonui/buttons': patch
'@salmonui/notifications': patch
'@salmonui/calendars': patch
'@salmonui/dropdowns': patch
'@salmonui/kanban': patch
'@salmonui/data-grid': patch
'@salmonui/overlays': patch
'@salmonui/layout': patch
'@salmonui/navigation': patch
'@salmonui/inputs': patch
'@salmonui/query-builder': patch
'@salmonui/charts': patch
'@salmonui/chat': patch
'@salmonui/editors': patch
'@salmonui/pivot-table': patch
'@salmonui/scheduler': patch
'@salmonui/gantt': patch
'@salmonui/rich-text': patch
'@salmonui/pdf-viewer': patch
'@salmonui/mcp': patch
---

Escape closes an open Select, Combobox, TreeSelect or TimePicker popup wherever focus is, not only on the trigger: a popup opened through the controlled `open` prop while focus stays on another control (a button that opened it) closed only on an outside click, and inside a Dialog the same Escape closed the whole Dialog. The popup now takes Escape as the top layer (`onOpenChange(false)` once, reason `escape`), and focus returns to the trigger only when it was inside the popup or lost, so the control that opened it keeps focus.
