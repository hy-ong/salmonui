---
'@salmonui/layout': minor
---

Add `Container` (`@salmonui/layout/container`), a server-component page wrapper: it pads its content and steps its width by the space it gets (not the viewport), centered: the full width below 640px, then 640, 768, 1024, 1280 and 1536px, which also holds on ultrawide screens. `maxWidth` sets one fixed cap instead (`'none'` for the full width); the `--salmon-container-max-inline-size`, `--salmon-container-padding-block` and `--salmon-container-padding-inline` variables change the defaults.
