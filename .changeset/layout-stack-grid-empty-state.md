---
'@salmonui/layout': minor
---

Add `Stack` (`@salmonui/layout/stack`), `Grid` (`@salmonui/layout/grid`) and `EmptyState` (`@salmonui/layout/empty-state`), all server components. `Stack` lays children in a column or a row with a `gap`, `align`, `justify` and `wrap`; `Stack.Item grow` takes the space left, and in a vertical Stack with a set height the other children keep their content height (the Stack overflows instead of clipping a Card). `Grid` is a layout grid for fields and cards that drops columns as its own width shrinks (`columns`, `gap`; `Grid.Item` with `span="full"` and `align`); fields directly in the Grid and inside a `Grid.Item` fill the column without `fullWidth`. `EmptyState` is a centered placeholder with a `title`, an `icon`, an `action` and a description.
