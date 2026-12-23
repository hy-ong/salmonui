---
'@salmonui/core': minor
'@salmonui/navigation': minor
---

`TreeView` can filter: `filter` searches the loaded items by text or a function and shows the ancestors of a match open without changing the expanded ids, and `onFilterLoad` loads the branches above matches that are not loaded yet (with a `filter` function, pass the text as `filterText`). Also `defaultExpanded`, `defaultSelected`, `renderExpandIcon`, `showLines`, `variant="directory"`, `loaded` with `onLoadedChange`, and `onItemContextMenu` for a right click, the context menu key or a touch long press, on iOS too.
