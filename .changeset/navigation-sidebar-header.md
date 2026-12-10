---
'@salmonui/navigation': minor
---

Add the `height` prop to `SidebarLayout` (a number of pixels or a CSS length; the panel and the main area then scroll on their own) and `SidebarHeader`, a `<header>` across the whole layout above the panel and the main area, for an app bar.

Fix `collapseBelow` without StrictMode: below the breakpoint the layout now switches to the overlay presentation and the trigger opens the drawer. The root element ref was recreated on every render, so the lazily loaded breakpoint measurement found no root when it mounted and never measured.
