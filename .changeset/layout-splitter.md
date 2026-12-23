---
'@salmonui/layout': minor
'@salmonui/locales': minor
---

Splitter collapse buttons and resize options.

- **Breaking:** a `collapsible` pane shows collapse and expand buttons on the separator on hover, on focus and on devices without hover. `collapsible={{ start: true, end: true, showButton: false }}` hides them.
- `lazy` previews the separator and resizes on release; `onSeparatorDoubleClick`, `resetOnDoubleClick`, `handleIcon`, `unmountCollapsed` and `animated` are new.
- With two collapsible panes around a separator, Enter expands the collapsed one, and the second pane's collapse button is in the Tab order.
