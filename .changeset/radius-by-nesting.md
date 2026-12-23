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
'@salmonui/kanban': minor
'@salmonui/layout': minor
'@salmonui/navigation': minor
'@salmonui/notifications': minor
'@salmonui/overlays': minor
'@salmonui/pdf-viewer': minor
'@salmonui/pivot-table': minor
'@salmonui/query-builder': minor
'@salmonui/rich-text': minor
'@salmonui/scheduler': minor
---

Corner radii follow the nesting level of each component.

- A framed container inside a Card, Dialog, Drawer or Popover (Data Grid, Table, Accordion, Calendar, Listbox, Message, the editors, Gantt, Scheduler, Kanban columns and others) takes the `md` radius instead of repeating the `lg` of its parent, through the new `--salmon-container-radius` variable. Popups and dialogs keep `lg`.
- Rows of the Select, Combobox and TreeSelect popups, Listbox, TreeView, the Data Grid filter value list and the Pivot Table member list sit 4px from the frame with the `sm` radius, like Menu items; they were square and ran to the frame.
- Segments of ToggleButtonGroup, the Scheduler view switcher, the QueryBuilder And / Or switch and the Gantt pane switcher, and other inner corners, are concentric with the corner around them.
