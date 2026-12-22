---
title: Table
description: A server-component native table for form-style rows whose cells hold input fields, sized like the Data Grid.
category: Containers
order: 9
demos: [layout-table]
---

`Table` is a native, semantic `<table>` in a horizontally scrolling frame. It
lives in `@salmonui/layout/table` with its own stylesheet and renders in React
Server Components. You write the children as native `thead`, `tbody`, `tfoot`,
`tr`, `th` and `td`; the component has no parts of its own.

## Table or Data Grid

Use `Table` for a small, form-style table where each row holds input fields,
such as `TextField`: order lines, a list of contacts to edit. It does no
sorting, paging, virtualization or selection. When you need those, or a lot of
rows, use the [Data Grid](/docs/data-grid).

```tsx
import { Table } from '@salmonui/layout/table';
import { TextField } from '@salmonui/inputs/text-field';
import '@salmonui/layout/table/styles.css';

<Table aria-label="Order lines">
  <thead>
    <tr>
      <th scope="col">SKU</th>
      <th scope="col">Name</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">A-100</th>
      <td>
        <TextField aria-label="Name of A-100" defaultValue="Keyboard" fullWidth />
      </td>
    </tr>
  </tbody>
</Table>
```

<!-- demo: layout-table -->

## Look

The look matches the Data Grid: rows are 36px and the header row is 40px (the
Data Grid's default `rowHeight` and `headerHeight`, row line included). As in
the Data Grid's fixed-height rows, cells have no block padding, so a 32px
(`md`) control fits a row, and 12px inline padding; taller content makes its
row taller. Borders, text size and colors are the Data Grid's: the header row
takes the theme's table header surface (the primary color, in the dark scheme
the dark scheme's primary, with a derived text color by default; see [Appearance](/docs/data-grid/appearance#surfaces)),
and a short centered line in the surface's border color
(`--salmon-surface-table-header-border`) separates adjacent header cells, with
none after the last cell or on a cell with `colSpan`; it takes no width. The
rules use child selectors, so a table nested in a cell is not affected.

Directly in a [Card](/docs/layout/card#a-data-grid-or-table-in-a-card), a
Table fills it edge to edge without a frame of its own.

## Variations

All are off by default.

- `size`: `'md'` (default) is the look above. `'sm'` has 28px rows, a 32px
  header, 8px inline padding and small text; a 32px control makes its row
  taller, so give fields in it `size="sm"`. `'lg'` has 48px rows and header
  and 16px inline padding.
- `striped` shades the even `tbody` rows.
- `bordered` draws a line between columns, in the header in place of the short
  divider. The line goes on every cell but the last one of its row, so check
  tables whose last column uses `rowSpan`.
- `hoverable` highlights the `tbody` row under the pointer.

```tsx
<Table aria-label="Stock" size="sm" striped bordered hoverable>
  …
</Table>
```

## Keyboard and accessibility

Tab follows the native order, cell by cell, through the fields in each row.

- Use `<th scope="col">` for column headers and `<th scope="row">` for a row
  header.
- A field without a visible label needs an `aria-label` (the column header is
  not enough on its own); name the table with `aria-label` or a `<caption>`.
