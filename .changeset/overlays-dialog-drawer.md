---
'@salmonui/core': minor
'@salmonui/overlays': minor
---

Dialog and Drawer defaults and built-in actions.

- **Breaking:** `Dialog` and `Drawer` show a close button by default, and a backdrop press closes a `Dialog` too. A key left out of a `dismissible` object now counts as on. Pass `closeButton={false}`, and `dismissible={{ escape: true, outside: false }}` on a Dialog, for the previous behavior.
- **Breaking:** `Drawer` opens from the end edge (was start) and is 378px wide or tall by default (was 320px). Pass `side="start"` and `size={320}` for the previous panel.
- `Dialog` takes confirm and cancel buttons with an async `onConfirm`, a `footer` function, `loading`, `closeIcon`, `backdrop` and `renderContent`. `AlertDialog` takes status icons and button props.
- `dialog.confirm()` and the other module-level functions open a dialog from any client code while a `DialogProvider` is mounted; the provider takes `max`, and `useDialogs` and the returned handles `update` and `close` them.
- **Breaking:** a `Drawer` moves 180px inward while a Drawer inside it is open. Pass `push={false}` to keep it in place.
- `Drawer`: named sizes, `extra` and `resizable`.
