---
'@salmonui/core': minor
'@salmonui/locales': minor
'@salmonui/data': minor
'@salmonui/export': minor
'@salmonui/buttons': minor
'@salmonui/notifications': minor
'@salmonui/calendars': minor
'@salmonui/dropdowns': minor
'@salmonui/kanban': minor
'@salmonui/data-grid': minor
'@salmonui/overlays': minor
'@salmonui/layout': minor
'@salmonui/navigation': minor
'@salmonui/inputs': minor
'@salmonui/query-builder': minor
'@salmonui/charts': minor
'@salmonui/chat': minor
'@salmonui/editors': minor
'@salmonui/pivot-table': minor
'@salmonui/scheduler': minor
'@salmonui/gantt': minor
'@salmonui/rich-text': minor
'@salmonui/pdf-viewer': minor
'@salmonui/mcp': minor
---

Surfaces follow Apple's grouped model instead of outlines: layers come from background color, not borders.

- Light `--salmon-surface-base` is now a light gray (`#f3f4f8`, was white): the page and window layer. Content and controls sit on `--salmon-surface-raised` (white); popups on `--salmon-surface-overlay`. `--salmon-surface-sunken` and `--salmon-surface-disabled` move a step darker (`#e3e5e9`). Dark keeps its base / raised / overlay steps. `--salmon-border-strong` and `--salmon-text-placeholder` sit at exactly 4.5:1 (light `#6f7074`), `--salmon-border-default` at 3:1 (`#8c8d91`).
- Fields, triggers, checkboxes, grid cells, editors, chart plot areas and other content use `surface-raised` instead of `surface-base`; only page-level backgrounds (SidebarLayout, Kanban's board) keep `surface-base`.
- Containers draw no outline: Card, Data Grid (and its toolbar, group panel, adaptive bar, pager), Accordion, dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, Gantt, Scheduler, PDF viewer, Conversation, Image editor, Query-builder groups and pivot dialogs keep a transparent border (drawn in forced colors) and a raised surface; nested containers use `surface-sunken`. Under `prefers-contrast: more` they draw `--salmon-border-default`.
- Neutral buttons (Button's neutral solid and the buttons inside components) are a gray fill without an outline (`--salmon-text-primary` at 10 %, 14 % on hover, 18 % pressed); outline buttons keep their 3:1 border.
- Segmented controls (attached ToggleButtonGroup, Scheduler's view switcher, Gantt's narrow pane switch, QueryBuilder's And / Or) are a gray track with a raised, lightly shadowed selected segment; forced colors mark it with Highlight.
- Fields keep their 3:1 border and focus; popups keep their subtle edge and shadow; the table header line stays a 3:1 boundary.
