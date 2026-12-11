---
title: Table filling a tab in a Drawer
description: A Drawer with Tabs whose History panel is marked fill - the paged Data Grid at height 100% takes the height the drawer body leaves and scrolls inside, while the longer Details panel scrolls the body.
category: layout
---

Open the drawer: the History tab's Data Grid reaches the bottom of the
body, its pager stays in view and its 60 rows scroll inside the grid.
`TabPanel fill` makes Tabs take the body's height while that panel is
selected. The Details tab has no `fill`, so Tabs takes its content height
there and the drawer body scrolls as usual.
