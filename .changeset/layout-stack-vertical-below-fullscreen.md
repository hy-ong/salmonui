---
'@salmonui/layout': minor
---

Add `verticalBelow` to `Stack`: a horizontal Stack lays every child on its own full line while its own inline size is below the given width (pixels or a CSS length), pure CSS. `Stack` and `Container` get the page surface (`--salmon-surface-base`) as their background and scroll when they are shown full screen with `requestFullscreen`; a full-screen Stack also gets 16px of padding (`--salmon-stack-fullscreen-padding`).
