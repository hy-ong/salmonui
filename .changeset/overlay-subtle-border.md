---
"@salmonui/dropdowns": patch
"@salmonui/buttons": patch
"@salmonui/overlays": patch
"@salmonui/calendars": patch
"@salmonui/inputs": patch
"@salmonui/scheduler": patch
"@salmonui/rich-text": patch
"@salmonui/editors": patch
"@salmonui/data-grid": patch
"@salmonui/chat": patch
"@salmonui/gantt": patch
"@salmonui/layout": patch
---

Floating panels (Select, Combobox, TreeSelect and Mention popups, Menu popups, Popover, date and color picker popups, and the scheduler, rich text, inline edit, data grid, text suggest, inline assist and Gantt popups) draw their outline with `--salmon-border-subtle` instead of the input-strength `--salmon-border-default`, matching Toast; the elevation shadow carries the separation. Card uses the subtle border too: it is a container, not a control. Inline menus, inputs and buttons keep their borders.
