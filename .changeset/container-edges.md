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

Every container draws a subtle edge again (`--salmon-border-subtle`), on the page and inside other containers, in light and dark: Card (and a Card inside a Card), Data Grid with its toolbar, group panel, adaptive bar and pager, Accordion (and a nested Accordion), dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, the inline color picker panel, Gantt, Scheduler, PDF viewer, Conversation and its attachments, Image editor, Query-builder groups, pivot dialog fieldsets, Kanban columns and cards, File upload items and the Signature pad surface. Surfaces still carry the layering (the gray page, raised content, sunken insets); the 0.6.0 `--salmon-nested-edge` property is gone. Under `prefers-contrast: more` containers keep `--salmon-border-default`.
