---
title: Pager
description: The standalone Pager from @salmonui/navigation/pager - the Data Grid pager's page sets, keys, page sizes and narrow layout for any paged list, controlled by page and pageSize.
category: Pager
order: 120
demos: [pager-basics, pager-router]
---

```tsx
import { Pager } from '@salmonui/navigation/pager';
import '@salmonui/navigation/pager/styles.css';

const [page, setPage] = useState(1);
const [pageSize, setPageSize] = useState(20);

<Pager
  page={page}
  onPageChange={(e) => setPage(e.page)}
  totalCount={1234}
  pageSize={pageSize}
  pageSizeOptions={[20, 50, 100]}
  onPageSizeChange={(e) => setPageSize(e.pageSize)}
/>
```

`Pager` is the Data Grid pager published for any paged list: first,
previous, numeric, next and last buttons, `…` buttons for the previous and
next page sets, an optional page size control and the
"1 of 10 pages (100 items)" info. It does not import the Data Grid or its
engine: the page count is `ceil(totalCount / pageSize)`. The page-set math is
the Data Grid pager's, so both pagers show the same buttons. `ref` is the `<nav>` element; `className`, `style`,
`id` and other DOM props reach it.

## Page and page size

`page` is 1-based. Pass `page` and `onPageChange` to control it, or
`defaultPage` for an uncontrolled pager. `pageSize` / `defaultPageSize` /
`onPageSizeChange` work the same way; the default size is 10. The rendered page is clamped into `1..pageCount`, so a
stale `page` after the total shrinks shows the last page.

`buttonCount` (default 8) is the number of numeric buttons at a time.
Buttons come in sets: on page 20 with 8 buttons the pager shows
17 to 24, and the `…` buttons jump to page 16 and page 25.

`size="sm"` makes 24 px buttons for a dense footer and `size="lg"` 40 px
ones (the default `'md'` follows the theme's control height), and `variant="outline"` marks the
current page with a primary border on a tinted fill instead of the solid
primary button. Both write `data-size` / `data-variant` on `.salmon-pager`
only when set; their metrics and colors are inline custom properties and
styles, so pages without them load no extra CSS.

```tsx
<Pager size="sm" variant="outline" totalCount={96} pageSize={25} showInfo={false} />
```

The page size control appears once the total is greater than 50, offering
10, 20, 50 and 100 (the Data Grid defaults). `pageSizeThreshold` changes
that limit. It does not appear by itself while the total is unknown, in
`simple` mode, or when `pageSize` is passed without `onPageSizeChange`.
`pageSizeOptions={false}` removes it.

Passing `pageSizeOptions` shows the control at any total: `true` offers the
four defaults, an array offers its own values, and `'all'` makes one page of
every item. A `pageSize` outside the options is still shown as the selected
value. With `pageSizeThreshold` as well, the control shows only when the
total is greater than it (it stays while the total is unknown).

`pageJump` adds a "Go to page" field after the page size control. It shows
the current page; type a page and press Enter, or leave the field, to go
there. A number outside the pages is clamped to the first or last page
(with an unknown total, to the next page at most), and Escape or text that
is not a number restores the current page. The change is one
`onBeforePageChange` / `onPageChange` pair with `source: 'keyboard'`, and
focus stays in the field. The field is a labelled native input
(`localeText.goToPage`) at the buttons' control height, and it stays
visible in the narrow layout.

`pageJump={{ goButton: true }}` adds a button with an arrow icon after the
field, named by `localeText.goToPage`; pass a node instead of `true` to use
it as the button content. Pressing it goes to the typed page.

```tsx
<Pager totalCount={1234} pageSize={20} pageJump={{ goButton: true }} />
```

## Layout and state

| Prop | Effect |
| --- | --- |
| `align="start" \| "center" \| "end"` | aligns the whole row, the info included; without it the info sits at the inline end |
| `disabled` | the buttons are `aria-disabled`, the page field and size select are disabled, keys do nothing; `goToPage` and `setPageSize` of the render context still work |
| `hideOnSinglePage` | renders nothing while the known total fits one page (also when a page size change leaves one page) |
| `buttonTitles={false}` | no `title` tooltips; the buttons keep their accessible names |

## Simple mode

`simple` shows only previous, a page field followed by the page count
("3 / 10") and next. The field works like the `pageJump` field and is named
by `localeText.goToPage`; `simple={{ readOnly: true }}` shows the page as
text. With an unknown total there is no page count. The info is shown only
when `renderInfo` is given, `pageSizeOptions` still works and `pageJump` is
ignored.

```tsx
<Pager totalCount={96} simple />
```

## Custom items

`renderItem(item)` replaces one button at a time. `item` has `type`
(`'page'`, `'first'`, `'previous'`, `'next'`, `'last'`, `'previousSet'`,
`'nextSet'`), `page` (where it goes), `current`, `disabled`, `label`,
`props` and `defaultItem`. Spread `props` on a link to give every page a URL:

```tsx
<Pager
  totalCount={95}
  page={page}
  renderItem={(item) => <a {...item.props} href={`?page=${item.page}`} />}
  onPageChange={(e) => setPage(e.page)}
/>
```

A click still pages through `onBeforePageChange` / `onPageChange`; on a link
the change and `onPageChange` follow right after the click event, so the
link's `href` does not move while it is being followed. The pager
calls `preventDefault()` on the link when the item is disabled or the change
is cancelled, so a router link does not navigate either. A click with
Ctrl, Meta, Shift or Alt, or with another mouse button, is left to the
browser and does not change the page. The pager keys change the page without
following the link, so keep the URL in `onPageChange` if both must agree.

## Events

Every user change has a cancellable before-event and an after-event.
Event objects are frozen and allocated only when a
handler is bound.

| Event | Payload |
| --- | --- |
| `onBeforePageChange` | `{ page, previousPage, source, reason }`; `preventDefault()` keeps the page |
| `onPageChange` | `{ page, previousPage, source, reason }` |
| `onBeforePageSizeChange` | `{ pageSize, previousPageSize, page, previousPage, source }`; `preventDefault()` keeps the size and the page |
| `onPageSizeChange` | `{ pageSize, previousPageSize, page, previousPage, source }` |

`source` is `'pointer'`, `'keyboard'`, `'touch'` or `'api'` (calls of the
render context's `goToPage` and `setPageSize`). A page size change keeps the
first item of the current page in view and clamps the page to the new page
count (the Data Grid rule): page 3 of size 10 becomes page 2 of
size 20. When the page moves that way, `onPageChange` follows
`onPageSizeChange` with `reason: 'pageSize'`, so a controlled app updates
both values from the two after-events; no `onBeforePageChange` fires for
the clamp. Setting the `page` or `pageSize` prop fires no events.

## Unknown totals

`totalCount={null}` pages a list whose size is not known yet, such as a
cursor-paged API (*Salmon*). Pass `hasNextPage` while a next page
exists: Next stays enabled, the numeric buttons end at the next page, the
Last button is not rendered, and the info reads "Page 3".

```tsx
<Pager page={page} onPageChange={(e) => setPage(e.page)} totalCount={null} hasNextPage={!!cursor} />
```

## Info and templates

`showInfo` (default `true`) shows "3 of 10 pages (100 items)".
`renderInfo(ctx)` replaces that text, and `children` render after it as an
extra message.

`renderPager(ctx)` replaces everything inside the `<nav>`. The
context is the Data Grid one: `page`, `pageSize`, `pageCount`
(`null` for an unknown total), `totalCount`, `range` (first and last item
of the page, 1-based; `[0, 0]` when empty, `null` for an unknown total),
`hasNextPage`, `goToPage(n)`,
`setPageSize(n | 'all')`, plus `defaultPager`, the built-in content, which
you can wrap.

```tsx
<Pager
  totalCount={total}
  pageSize={20}
  renderPager={(ctx) => (
    <button type="button" disabled={!ctx.hasNextPage} onClick={() => ctx.goToPage(ctx.page + 1)}>
      Load more
    </button>
  )}
/>
```

### Page size control

The built-in control is a native `<select>` labelled by
`localeText.pageSize`. It keeps the Pager within its 3.9 KB budget; the
Dropdowns `Select` would add about 11 KB. To use `Select` or any other
control, pass `renderPageSize(ctx)`. The context has `value` (`number` or
`'all'`), `options` (`{ value, label }[]`), `label`, `disabled` and
`setPageSize`.

```tsx
import { Select } from '@salmonui/dropdowns/select';

<Pager
  totalCount={total}
  pageSizeOptions={[10, 20, 50]}
  renderPageSize={(ctx) => (
    <Select
      disabled={ctx.disabled}
      aria-label={ctx.label}
      value={ctx.value}
      onValueChange={(value) => value !== null && ctx.setPageSize(value as number | 'all')}
      data={ctx.options}
    />
  )}
/>
```

## Text and icons

`localeText` takes any subset of the strings; the English defaults are
exported as `PAGER_DEFAULT_LOCALE_TEXT`. Messages use the Data Grid
format: `{param}` templates and plural forms chosen with `locale`; numbers
use the locale's number format ("(1,000 items)").

| Key | Default |
| --- | --- |
| `label` | `Pagination` (the landmark name; an `aria-label` prop wins) |
| `firstPage`, `previousPage`, `nextPage`, `lastPage` | `First page`, `Previous page`, `Next page`, `Last page` |
| `previousPages`, `nextPages` | `Previous pages`, `Next pages` (the `…` buttons) |
| `pageButton` | `Page {page}` (name of a numeric button) |
| `pageLabel` | empty; visible text before each page number |
| `pagerInfo` | `{page} of {pageCount} pages` |
| `pagerInfoUnknown` | `Page {page}` |
| `pagerItems` | `(1 item)` / `({count} items)` |
| `pageSize`, `allItems` | `Items per page`, `All` |
| `goToPage` | `Go to page` (the label of the `pageJump` field and its button, and the name of the `simple` field) |

`icons` (`first`, `previous`, `next`, `last`) replaces the built-in icons
with your nodes. The built-in icons are CSS masks in the text color and
are mirrored under `dir="rtl"`; your nodes are not.

## Keyboard and accessibility

The pager is a `<nav>` landmark named by `localeText.label`, the current
page button has `aria-current="page"`, and every button has a name; the
first, previous, next and last buttons use `aria-disabled` at the ends so
keyboard users keep their place. Tab moves between the controls.
With focus on a pager button, the Data Grid pager keys apply:

| Key | Action |
| --- | --- |
| ArrowLeft, PageUp | Previous page |
| ArrowRight, PageDown | Next page |
| Home, Ctrl+Alt+PageUp | First page |
| End, Ctrl+Alt+PageDown | Last page |
| Enter, Space | Press the focused button |

After a key changes the page, focus moves to the new current page button.
Under `dir="rtl"`, ArrowLeft moves forward and ArrowRight back; PageUp and
PageDown keep their meaning. Keys pressed on the page size control or the
page field do not change the page.

## Narrow widths

The pager is a size container. Below 480 px of its own width it hides the
other page numbers, the `…` buttons and the item count, and keeps
first, previous, the current page, next, last, the page size control, the page field and the page info (the Data Grid layout). Put it in a block that has a width: an
inline-size container does not size itself from its content.

## Router-driven Pager

The standalone Pager does not write the URL itself: a pager that
writes the URL competes with the application's router and would render
differently on the server. Leave it to your router: read the page from the
URL, pass it as `page`, and navigate in `onPageChange`. The Data Grid keeps
its own `paging.syncUrl` because the grid owns its paging state.

```tsx
// Next.js App Router
'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { Pager } from '@salmonui/navigation/pager';

export function ArticlePager({ total }: { total: number }) {
  const router = useRouter();
  const params = useSearchParams();
  const page = Number(params.get('page') ?? 1);
  return (
    <Pager
      page={page}
      pageSize={10}
      totalCount={total}
      onPageChange={(e) => {
        const next = new URLSearchParams(params);
        next.set('page', String(e.page));
        router.push(`?${next}`);
      }}
    />
  );
}
```

Because `page` is a prop, the server renders the page from the URL and the
client hydrates the same markup. The demo below does the same with
`history.pushState`, so Back restores the previous page.

## Server rendering

The pager reads no layout in render: the page set, the info and the
disabled ends follow from the props, so the server markup hydrates without
warnings. The narrow layout is a CSS container query, not a
measurement.

## Design notes

- The Pager has no methods: the page is a prop, and templates are
  React elements that need no manual cleanup or refresh. To change the page,
  set `page` (or call `ctx.goToPage(n)` inside `renderPager`).
- The URL is not written by the Pager; bind `page` to the router's
  search params as in [Router-driven Pager](#router-driven-pager).
- The info text and the extra message are plain props:
  `showInfo`, `renderInfo` and `children`; there is nothing to register.

## API reference

[`@salmonui/navigation/pager`](/docs/reference/navigation/pager): `Pager`,
`PAGER_DEFAULT_LOCALE_TEXT` and the event, context, icon and locale types.
