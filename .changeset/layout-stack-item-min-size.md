---
'@salmonui/layout': minor
---

Stack.Item: `minSize` (px or a CSS length) keeps the item at least that size on the Stack's main axis (block size in a vertical Stack, inline size in a horizontal one). A `Stack.Item grow` holding a `height="100%"` Data Grid, with content after it, keeps that height and the scrolling ancestor scrolls, instead of the item shrinking and the grid covering that content. With `verticalBelow` the larger minimum applies; without it nothing changes.
