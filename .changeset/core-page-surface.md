---
'@salmonui/core': patch
---

A page built only from Salmon UI components gets the theme's background and text color. `@salmonui/core/styles.css` now paints `<body>` with `--salmon-surface-base` and `--salmon-text-primary` (the body background also fills the browser canvas), and the outermost `ThemeProvider`, while it is the only top-level one, puts its theme hash and an explicit `light` or `dark` scheme on `<html>` while it is mounted, so the page, `color-scheme` and native scrollbars follow the theme's `colorScheme` instead of only the operating system (a light theme on a dark system no longer shows a dark page around light cards). A nested `ThemeProvider`, or top-level ones side by side, still theme only their own subtrees. Application CSS that sets the `html` or `body` background or color keeps winning (the `salmon` cascade layer); printed pages keep a transparent body.
