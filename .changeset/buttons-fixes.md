---
'@salmonui/buttons': patch
---

Button, menu and tag fixes.

- Button: disabled chip and ghost buttons look disabled, `hidden` works on full-width buttons and groups, `progress={NaN}` shows no progress, and a `ToggleButton` in a disabled `ButtonGroup` no longer submits its value. The tab stop of a single-select `ToggleButtonGroup` is the checked item, and its arrow keys skip disabled items and no longer select loading ones.
- Menu: disabled items no longer run `onClick`, a held Enter that opens a menu no longer runs its first item, a loading `MenuButton` does not open from the arrow keys, and an open submenu can be entered again from the keyboard. `ContextMenu` binds to targets that mount later, no longer opens together with a nested one or after the application prevented the event, and its menu clicks no longer reach the wrapper's `onClick`. A controlled `Menubar` whose parent ignores a change accepts the next one. Arrow icons mirror under any `dir` ancestor, and `SplitButton fullWidth` works.
- TagGroup: a removal that is applied later no longer takes focus from another field, focus lands on the tag that took the removed one's place, `empty` shows for `false` and `null` children, and the drag ghost follows the pointer in RTL.
