---
'@salmonui/core': patch
'@salmonui/overlays': patch
---

A `Dialog` or `Drawer` whose `Body` and `Footer` sit inside a `<form>` (or `Form`), as the docs show, no longer breaks when the content is taller than the screen: the body scrolls and the title and footer stay in view. Before, the form grew to its content, the body never scrolled and the dialog clipped its top or its footer.
