---
'@salmonui/data-grid': minor
'@salmonui/navigation': minor
---

Pager defaults and layout options.

- **Breaking:** `Pager` and Data Grid paging start at 10 items per page (was 12), and `pageSizeOptions: true` offers 10, 20, 50 and 100 (was All, 5, 10, 12 and 20). Pass `defaultPageSize={12}` to `Pager`, `pageSize: 12` to the grid's `paging`, or an options array for the previous values.
- **Breaking:** `Pager` without `pageSizeOptions` shows a page size select once `totalCount` is greater than `pageSizeThreshold` (default 50), except in `simple` mode or with a `pageSize` without `onPageSizeChange`. Pass `pageSizeOptions={false}` to hide it.
- `Pager`: `size="lg"`, `align`, `disabled`, `hideOnSinglePage`, `simple`, `renderItem`, `pageJump.goButton`, `buttonTitles` and the item range of the page in the render context.
