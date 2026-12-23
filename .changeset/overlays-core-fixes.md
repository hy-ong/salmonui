---
'@salmonui/core': patch
'@salmonui/overlays': patch
---

Overlay fixes.

- The `cancel` event of a file input and a forced close by Chrome no longer close a dialog its owner keeps open. Focus or a press in a dialog opened from a popover no longer closes that popover. Client-mounted modeless dialogs take focus, and a title or description that mounts late labels the dialog.
- An overlay is placed again when its box changes size.
- `useAlert` shows a single action. With `followCursor`, keyboard focus places the Tooltip at its trigger.
