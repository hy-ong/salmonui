---
'@salmonui/core': minor
'@salmonui/overlays': minor
---

Full-screen dialogs (`fullScreen`) pad their content by the safe-area insets (`env(safe-area-inset-*)`) on every edge, and drawers on the edges that touch the screen; the close button moves in with them, and the inline edges follow `dir`. Pages without `viewport-fit=cover` have zero insets and look as before.
