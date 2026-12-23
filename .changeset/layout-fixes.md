---
'@salmonui/layout': patch
---

A `Splitter` without `onResize` can be resized by pointer. A pane without a size no longer moves the separator away from the pointer, cancelled and rejected resizes put the rendered sizes back, and a separator next to a collapsed pane no longer resizes it. `DashboardLayout` calls a panel's own `onPointerDown`, `onKeyDown` and `onBlur`. A disabled Timeline item mutes its custom marker and opposite text.
