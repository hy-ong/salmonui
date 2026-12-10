---
'@salmonui/core': patch
'@salmonui/calendars': patch
'@salmonui/data-grid': patch
---

Opening a `Dialog`, `Drawer`, `Popover` or another focus-managing overlay under React `StrictMode` in development no longer moves focus out to the trigger and back in. Before, StrictMode's extra effect cleanup closed the overlay and returned focus, so a required field with `data-autofocus` in a `Form` was blurred and showed its required error before any input. The same applies to the date picker sheet (`popupMode="modal"`) and the Data Grid edit dialog. Closing an overlay still returns focus to the element that opened it.
