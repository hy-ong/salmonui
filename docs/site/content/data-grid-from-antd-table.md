---
title: From antd Table
description: antd Table props mapped to DataGrid props.
category: Data Binding
order: 95
demos: []
---

## Table props

| antd Table | DataGrid |
| --- | --- |
| `dataSource` | `data` |
| `columns` | `columns` |
| `rowKey` | `getRowId` |
| `column` | `defaultColumn` |
| `bordered` | `gridLines="both"` |
| `rowHoverable` | `highlightOnHover` |
| `size` | `rowHeight`, `headerHeight` |
| `loading` | `loading`, `renderLoading`; automatic for a data source |
| `locale` | `localeText`, `locale` |
| `locale.emptyText` | `renderEmpty` |
| `className`, `style` | `className`, `style` |
| `classNames`, `styles` | `classNames`, `styles` |
| `rowClassName={(record, index) => …}` | `rowClassName={(row, rowIndex) => …}` |
| `onRow` | `getRowProps` |
| `onHeaderRow` | `getHeaderRowProps` (the filter row too) |
| `title={(data) => …}` | `renderTitle` |
| `footer={(data) => …}` | `renderFooter` |
| `showHeader` | `showHeader` |
| `tableLayout` | — |
| `components.body.row` | `renderRow` |
| `components.ExpandIcon` | `icons`, `detailColumn.renderToggle` |
| `getPopupContainer` | — |
| `sortDirections={['ascend', 'descend']}` | `sorting={{ order: ['asc', 'desc'] }}` |
| `showSorterTooltip` | `sorting={{ tooltip: true }}` |
| `onChange` (sort) | `onSortChange` |
| `onChange` (filters) | `onFilterChange` |
| `onChange` (pagination) | `onPageChange` |
| `onChange` `extra.currentDataSource` | `onViewChange` |
| `ref.scrollTo({ key })` | `ref.current.scrollToRow(rowId, { align })` |
| `ref.scrollTo({ index, top, offset })` | — |
| `ref.nativeElement` | `ref.current.element` |

## Column props

| antd Column | DataGrid column |
| --- | --- |
| `dataIndex: 'name'` | `field: 'name'` |
| `dataIndex: ['a', 'b']` | `valueGetter: (row) => row.a.b` with `id` |
| `key` | `id` |
| `title` | `header` |
| `title={() => …}` | `renderHeader` |
| `render={(value, record, index) => …}` | `renderCell: ({ value, row, rowIndex }) => …` |
| `shouldCellUpdate` | Not needed |
| `align: 'left' \| 'right'` | `align: 'start' \| 'end'` |
| `className` | `cellClassName` |
| `onCell` | `cellProps` |
| `onCell` `colSpan` / `rowSpan` | `colSpan` / `rowSpan` |
| `onHeaderCell` | `headerProps` (object or function) |
| `colSpan` (header) | `headerColSpan` (0 on a covered column is optional) |
| `rowScope` | `rowHeader` |
| `children` (column group) | `columns` |
| `width` | `width` |
| `minWidth` | `minWidth` |
| `hidden` | `hidden` |
| `responsive` | `visibleFrom` (one breakpoint; a column the user shows stays shown) |
| `fixed: 'start' \| 'end'` | `pinned: 'start' \| 'end'` |
| `ellipsis` | `overflow: 'ellipsis'` |
| `ellipsis: { showTitle: true }` | `overflow: 'ellipsisWithTooltip'` |
| `sorter: compareFn` | `sortComparator: (a, b, rowA, rowB) => …` (cell values first) |
| `sorter: true` (server) | `sorting` with a data source in `data` |
| `sorter: { multiple: n }` | `sorting={{ multiple: true }}`, `sortPriority: n` |
| `sortOrder` (current order, controlled) | `sorting={{ sortBy: [{ field, direction }] }}` |
| `defaultSortOrder: 'ascend'` | `defaultSort: 'asc'` |
| `sortDirections` | `sortOrder: ['asc', 'desc', null]` (the click cycle) |
| `showSorterTooltip` | `sortTooltip` |
| `sortIcon` | `icons` |
| `filters` | `filter: { items }` |
| `filterMode: 'menu' \| 'tree'` | `filter: { mode: 'list' \| 'tree' }` |
| `filterMultiple` | `filter: { multiple }` |
| `filterSearch` | `filter: { search }` |
| `filterDropdown` | `renderFilterMenu` |
| `filterIcon` | `renderFilterIcon` |
| `onFilter` | `filterPredicate` |
| `filteredValue` | `filtering={{ filters }}` |
| `defaultFilteredValue` | `filtering={{ filters }}` |
| `filtered` | — |
| `filterOnClose` | — |
| `filterResetToDefaultFilteredValue` | — |
| `filterDropdownProps` | — |

## rowSelection

| antd `rowSelection` | DataGrid |
| --- | --- |
| `rowSelection={{}}` | `columns={[{ type: 'selection' }, …]}` |
| `type: 'checkbox' \| 'radio'` | `selection={{ control: 'checkbox' \| 'radio' }}` |
| `selectedRowKeys` | `selection={{ rowIds }}` |
| `defaultSelectedRowKeys` | `ref.current.selectRows(rowIds)` in `onReady` |
| `onChange(keys, rows)` | `onSelectionChange={(e) => e.rowIds, e.rows()}` |
| `onSelect` | `onSelectionChange` (`e.added`, `e.removed`) |
| `getCheckboxProps` `disabled` | `selection={{ isRowSelectable: (row) => boolean }}` |
| `getTitleCheckboxProps` | — |
| `preserveSelectedRowKeys` | `selection={{ persistent: true }}` |
| `selections: true` | `selection={{ menu: true }}` |
| `selections: [{ key, text, onSelect }]` | `selection={{ menu: [{ id, label, onSelect }] }}` |
| `checkStrictly: false` (tree) | `tree={{ checkbox: { cascade: true } }}` |
| `columnWidth` | Selection column `width` |
| `fixed` | Selection column `pinned: 'start'` |
| `columnTitle` | Selection column `renderHeader` |
| `renderCell` | Selection column `renderCell` |
| `onCell` | Selection column `cellProps` |
| `align` | Selection column `align` |
| `hideSelectAll` | — |

## expandable

| antd `expandable` | DataGrid |
| --- | --- |
| `expandedRowRender(record)` | `renderDetail={({ row }) => …}` |
| `expandedRowKeys` | `expandedDetails` |
| `onExpandedRowsChange` | `onExpandedDetailsChange` |
| `defaultExpandedRowKeys` | `defaultExpandedDetails={rowIds}` |
| `defaultExpandAllRows` | `defaultExpandedDetails` |
| `onExpand` | `onDetailToggle` |
| `rowExpandable` | `hasDetail` |
| `expandRowByClick` | `expandDetailOnRowClick` |
| `showExpandColumn: false` | `detailColumn={{ hidden: true }}` |
| `columnWidth` | `detailColumn={{ width }}` |
| `columnTitle` | `detailColumn={{ header }}` |
| `fixed` | `detailColumn={{ pinned }}` |
| Expand column order | `detailColumn={{ position }}` |
| `showExpandAll` | `detailColumn={{ showExpandAll: true }}` |
| `expandIcon` | `detailColumn={{ renderToggle }}` |
| `expandedRowClassName` | `classNames={{ detailRow }}` |
| `forceRender` | — |
| `onExpandAll` | `onDetailToggle` |
| `childrenColumnName` | `tree={{ childrenField }}` |
| `indentSize` | — |
| Tree `defaultExpandAllRows` | `tree={{ defaultExpanded: true }}` |
| Tree `expandedRowKeys` | `tree={{ expandedRows: { [rowId]: true } }}` |

## pagination

| antd `pagination` | DataGrid |
| --- | --- |
| `pagination={false}` | Omit `paging` |
| `current` | `paging={{ page }}` |
| `pageSize` | `paging={{ pageSize }}` |
| `total` | `paging={{ totalRowCount }}` |
| `pageSizeOptions`, `showSizeChanger` | `paging={{ pageSizeOptions }}` |
| `showQuickJumper` | `paging={{ pageJump: true }}` |
| `placement`, `position` | `paging={{ position, align }}` |
| `onChange`, `onShowSizeChange` | `onPageChange` |
| `itemRender`, `showTotal` | `renderPager` |

## scroll / sticky / virtual

| antd | DataGrid |
| --- | --- |
| `scroll={{ y }}` | `height` |
| `scroll={{ x }}` | Column `width` (horizontal scrolling is automatic) |
| `scroll.scrollToFirstRowOnChange` | — |
| `virtual` | `virtualization` (on by default) |
| `onScroll` | — |
| `sticky` | `height="auto"` with `stickyHeader` |
| `sticky={{ offsetHeader, offsetScroll, getContainer }}` | `stickyHeader={{ offset, offsetScrollbar, container }}` |

## Summary

| antd | DataGrid |
| --- | --- |
| `summary={(data) => <Table.Summary>…}` | `summary={({ rows }) => [{ cells }]}`, or `aggregates` for computed totals |
| `Table.Summary.Cell` `index`, `colSpan`, `align` | `cells: [{ field, content, colSpan, align }]` |
| `Table.Summary fixed="top"` | `position: 'top'` |
| `Table.Summary fixed` | Always fixed |

## Default values

| Setting | antd Table | DataGrid |
| --- | --- | --- |
| Row key | `key` | Set `getRowId` |
| Sorting | Per column with `sorter` | Off until `sorting` is set |
| Pagination | On, 10 per page | Off; 12 per page with `paging` |
| Row selection | Off | On, single row |
| Selection after sort, filter, page change | Kept for rows in `dataSource` | Kept (`persistent`) |
| Virtual scrolling | Off | On when the grid has a height |
| Column resize | None | Off (`resizable`) |
| Column reorder | None | Off (`reorderable`) |
| Striped rows | Off | On (`striped`) |
| Column width | Automatic | 160px |
