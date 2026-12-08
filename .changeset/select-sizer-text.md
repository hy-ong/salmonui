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

Select and TreeSelect draw the option labels that size their trigger as generated content (`::before` with `content: attr(data-label)`) instead of hidden text nodes, so the labels no longer show up in the control's `textContent`, in queries by text (Testing Library or Playwright `getByText` found the placeholder twice), in find in page or in copied text.
