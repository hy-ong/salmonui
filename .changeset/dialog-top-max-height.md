---
'@salmonui/core': patch
'@salmonui/overlays': patch
---

A Dialog with `placement="top"` no longer runs past the bottom of the screen. Its 48px top margin was not taken off the max height (the screen height less 32px), so tall content (a long form, or a Data Grid at `height="100%"` in a fill panel) pushed the Dialog 16px past the bottom edge and cut off the footer. The max height now takes off the space actually kept above and below: a top-placed Dialog stops 16px above the bottom (top 48px, bottom 884px on a 900px screen), the default placement keeps 16px on both sides, a full-screen Dialog drops the top margin, and a contained modeless Dialog stays inside its container.
