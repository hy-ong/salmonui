---
'@salmonui/core': minor
'@salmonui/overlays': minor
---

`Dialog.Title` and `Drawer.Title` (and `DialogTitle` / `DrawerTitle`) take `endAdornment` for status next to the title, such as an "Unsaved" badge: it renders after the text in `.salmon-dialog-title-adornment`, spaced from the text by `--salmon-space-3` and between its items by `--salmon-space-2` and centered on the text line. A title too long for its line still wraps, and the adornment moves below it. The adornment is part of the heading, so it is read in the dialog's accessible name. New types `DialogTitleProps` and `DrawerTitleProps`. A title without `endAdornment` renders as before.
