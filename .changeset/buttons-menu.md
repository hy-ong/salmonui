---
'@salmonui/buttons': minor
---

Menus open on hover and from any trigger, and `Menubar` can mark the current item.

- **Breaking:** `Menubar` items that do not fit move into a trailing "More options" menu (`overflow="menu"`). Pass `overflow="none"` for the previous default.
- `Menubar`: `selected`, `defaultSelected` and `onSelectedChange` highlight the current item and the top-level menu that contains it.
- `MenuButton` and `SplitButton`: `openOn="hover"` (close reason `leave`), `arrow` and the 12 logical placements. `MenuButton` takes `renderTrigger`, and menu items take `extra` content at the inline end.
