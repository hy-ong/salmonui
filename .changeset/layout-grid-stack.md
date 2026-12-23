---
'@salmonui/layout': minor
---

Grid and Stack additions.

- `Grid.Item` takes a numeric `span` (`0` hides the item), `offset`, `order`, `grow` and `basis`, for a fixed 12 or 24 column system. `columns`, `span`, `offset` and `order` accept a value per breakpoint; `Grid` gains axis gaps, `align`, `justify` and `wrap`. Without them a Grid still drops columns by its own width.
- `useBreakpoint` gives the same breakpoints in JavaScript.
- `Stack` takes `rowGap`, `columnGap`, `around` and `evenly` in `justify`, a reversed `wrap`, a `separator` between children and a `render` prop.
