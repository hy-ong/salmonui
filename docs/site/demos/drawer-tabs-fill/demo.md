---
title: Table filling a tab in a Drawer or Dialog
description: The same Tabs in a Drawer and in a Dialog without a height - the History panel is marked fill, so the paged Data Grid at height 100% takes the height the body leaves and scrolls inside, while the longer Details panel scrolls the body.
category: layout
---

Open the drawer: the History tab's Data Grid reaches the bottom of the
body, its pager stays in view and its 60 rows scroll inside the grid.
`TabPanel fill` makes Tabs take the body's height while that panel is
selected. The Details tab has no `fill`, so Tabs takes its content height
there and the drawer body scrolls as usual.

The dialogs hold the same Tabs without a `height`. With 3 rows the Dialog
stays at its content height and the grid is as tall as its rows; with 60
it grows to its maximum height and the rows scroll inside the grid, the
pager above the footer.
