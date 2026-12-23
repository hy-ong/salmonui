---
'@salmonui/layout': minor
---

Additions to existing layout components.

- `List`: `items` with `renderItem`, header, footer, load-more and pagination bands, loading and empty states (an `EmptyState` for an empty array; `empty={null}` shows nothing), a border, sizes, dividers, a vertical item layout and a column grid. `ListItem` takes `actions` and `extra`; `ListItemMeta` lines up media, title and description.
- `Table`: size, stripes, column borders and row hover.
- `Timeline`: loading items, a pending entry, a side or color per item, the opposite column width and hollow dots.
- `Avatar`: sizes per breakpoint, `srcSet`, `sizes`, `crossOrigin`, `draggable` and `onImageError`; text longer than two characters now shrinks to fit. `AvatarGroup` can wrap its "+N" avatar, for example in a popover.
