---
'@salmonui/layout': patch
---

`Container fill` keeps its bottom padding below the content when the content is taller than the parent: the Container had the parent's fixed height, so a Stack whose children overflowed it ran past the padding and, scrolled to the end, the last child touched the bottom of the scrolling area. The Container now starts at its content height (a `Stack.Item grow` counts only its `minSize`) and fills the parent when the content is shorter, so the Data Grid in a `Stack.Item grow` still fills the height left. With `minHeight` too, the Container is at least that tall and grows past it the same way.
