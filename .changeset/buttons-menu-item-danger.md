---
'@salmonui/buttons': minor
---

`MenuItem` and `MenuItemData` take `tone` (`'neutral'` default or `'danger'`, output as `data-tone`): a danger item paints its text and icon in `--salmon-color-danger-text` and its highlight (hover, press, keyboard) in `--salmon-color-danger-subtle`, for destructive commands. MenuButton, SplitButton, ContextMenu and Menubar menus get it through the shared Menu; disabled items keep the disabled look.
