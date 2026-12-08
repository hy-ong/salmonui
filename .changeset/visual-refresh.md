---
"@salmonui/core": minor
"@salmonui/buttons": minor
"@salmonui/inputs": minor
"@salmonui/dropdowns": minor
"@salmonui/overlays": minor
"@salmonui/notifications": minor
"@salmonui/layout": minor
"@salmonui/navigation": minor
"@salmonui/calendars": minor
"@salmonui/data-grid": minor
"@salmonui/pivot-table": minor
"@salmonui/query-builder": minor
"@salmonui/kanban": minor
"@salmonui/gantt": minor
"@salmonui/scheduler": minor
"@salmonui/charts": minor
"@salmonui/chat": minor
"@salmonui/editors": minor
"@salmonui/rich-text": minor
"@salmonui/pdf-viewer": minor
---

Visual refresh: lighter borders, softer elevation, larger radii and one focus style.

- `--salmon-border-default` now sits at exactly 3:1 against the surfaces (light `#909195`, was `#727376`), so inputs keep a WCAG 1.4.11 boundary without a dark frame and the `--salmon-border-strong` hover is visible again. High-contrast tokens are unchanged.
- Borders come in three tiers: none (ghost and toolbar buttons, list rows, menu items, tabs), `--salmon-border-subtle` (containers, overlays, separators, table lines, non-outline buttons) and `--salmon-border-default` (fields, select triggers, checkboxes, outline buttons, the splitter handle). Dialog, Accordion, Gantt, Scheduler, PDF viewer, Conversation, editor dialogs, inline menus, listboxes, dashboard panels and tab lists move to the subtle tier; the header-to-body line of tables (Data Grid, Gantt, Scheduler, the Combobox grid) stays a 3:1 boundary (4.5:1 in high contrast).
- Dialogs, drawers and editor or grid dialogs use `--salmon-surface-raised` (was `--salmon-surface-overlay`), so a Select, Menu or Popover opened inside one stays a step lighter in dark, where shadows do not show. Light is unchanged (both are white).
- `--salmon-shadow-md` and `--salmon-shadow-lg` become two-layer shadows; anchored popups use `md`, dialogs, drawers, sheets and toasts `lg`. `--salmon-radius-md` is 8px (was 6px) and `--salmon-radius-lg` 12px (was 10px).
- Fields (TextField, Select, TreeSelect, Combobox, pickers, DateField, OTP, editors and the inputs inside grids and dialogs) show focus as one selected-color edge (border plus ring at -1px) instead of a ring outside a gray border, and darken their border on hover. Standalone controls use the ring outside the element; items inside containers use it inside. Interactive parts that had no focus style get one.
