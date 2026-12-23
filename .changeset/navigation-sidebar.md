---
'@salmonui/navigation': minor
---

SidebarMenu and SidebarLayout additions.

- `SidebarMenu`: `selection` (`'single'`, `'multiple'`, `'none'`) with array values, divider entries (now part of the entry union), `danger` and `extra` on items, `renderExpandIcon`, `onSubmenuClick`, flyout offset, class and wrapper props, and `forceMountFlyouts`.
- `SidebarFooter` is a last row across the layout. `SidebarPanel` takes `footer`, `trigger` and `zeroWidthTrigger`, which reopens a panel without width.
