---
'@salmonui/navigation': patch
---

`TabPanel fill`: while that panel is selected, `Tabs` takes the full height of its parent (a Drawer or Dialog body, a Card body, a `Stack.Item grow`, any parent with a definite height) and the panel the height the tab list leaves, so a Data Grid at `height="100%"` in it fills the space, keeps its pager at the bottom and scrolls its rows inside. With another panel selected `Tabs` keeps its content height and the parent scrolls. CSS only, in every placement.

A `Tabs` with a set height no longer hides its tab list under a taller panel: the panel track was `1fr`, whose minimum is the panel's content height, so the list (minimum height 0) got a zero track and the panel covered it, taking the clicks. The panel track is now `minmax(0, 1fr)`; without a set height it is still the panel's content height.
