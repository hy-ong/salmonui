---
'@salmonui/layout': minor
'@salmonui/locales': minor
---

Card shorthand props and a default EmptyState.

- **Breaking:** `title` of `Card` is now its heading, not the HTML `title` attribute.
- `Card`: `title`, `extra`, `cover` and `actions` build the parts of a plain card. Also loading, hoverable, borderless and inner looks, `Card.Grid` cells and an inset for `Tabs` placed directly in it.
- **Breaking:** an `EmptyState` without an `icon` draws a small illustration, and without a title or description it says "No data" in the locale. `image={false}` leaves the picture out; `image` also takes a URL or a node, and `size` sets three sizes.
