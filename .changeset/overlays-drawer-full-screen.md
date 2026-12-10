---
'@salmonui/core': minor
'@salmonui/overlays': minor
---

`Drawer` takes `fullScreen`, as `Dialog` does: `true` fills the screen whatever `side` and `size` are, and `'mobile'` only below 640 px (the Dialog breakpoint), so a phone gets a full-screen panel without passing an oversized `size`. A full-screen drawer has no border or rounded corners, pads all four edges by the safe-area insets like a full-screen dialog, and still slides in from its side. Drawers without `fullScreen` are unchanged.
