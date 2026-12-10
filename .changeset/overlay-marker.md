---
'@salmonui/buttons': minor
'@salmonui/calendars': minor
'@salmonui/charts': minor
'@salmonui/core': minor
'@salmonui/data-grid': minor
'@salmonui/dropdowns': minor
'@salmonui/editors': minor
'@salmonui/kanban': minor
'@salmonui/navigation': minor
'@salmonui/overlays': minor
'@salmonui/pivot-table': minor
'@salmonui/rich-text': minor
---

Every open overlay root carries `data-salmon-overlay`, now a documented public contract: `element.closest('[data-salmon-overlay]')` tells whether focus or an event is inside a Salmon popup, menu, dialog or tooltip, and `document.querySelector('[data-salmon-overlay]')` whether one is open, without relying on internal classes such as `.salmon-dropdown-popup`. Before, only the overlays built on the shared popover primitive had it; the Select, Combobox, TreeSelect and Mention popups, the date and time picker popups, menus, Tooltip, Dialog, Drawer and AlertDialog (only while open), the Data Grid popups and dialogs, and the popups, dialogs and tooltips of the charts, Kanban, Pivot Table, Rich Text, Markdown Editor and SidebarMenu now carry it too.
