---
title: Spacing
description: The spacing rules every component follows, from the page gutter to the gap between an icon and its label, and how they line up and change with density.
category: Containers
order: 4
---

Every padding and gap in the components comes from one set of rules. Each
space belongs to a level, and a level has one value, so the same kind of
space looks the same in a Card, a Dialog, a Drawer, a Data Grid toolbar or
a form inside them. Applications that follow the same levels in their own
layout get the same rhythm.

## Levels

| Level | Where | Value |
| --- | --- | --- |
| Page | the [`Container`](/docs/layout/container) gutter around the page and the gap between the page's sections | 16px (`--salmon-space-5`) |
| Container inset | the padding on every side of a box with a border or a fill: Card, Dialog and Drawer, Popover, a TabPanel on the page, an Accordion panel, a Message or Toast, a Calendar and the picker popups, a Dashboard panel, a QueryBuilder group | 12px (`--salmon-space-4`) |
| Groups in a container | between the fields of one container, between the last field and its row of actions, between a title and the content under it | 12px, never more than the container inset |
| Controls in a row | between the buttons of an action row (Card actions, a Dialog footer, a toolbar), between tags or chips, between the controls of one filter condition | 8px (`--salmon-space-3`) |
| Inside a component | a label to its field, and a field to its description or error: 4px (`--salmon-space-2`); an icon to its text, and a checkbox or radio to its label: 8px; a small mark (status dot, required asterisk) to its text: 4px | 4px or 8px |

A Stack, a Grid or a FormRenderer without a `gap` of its own uses the
spacing of where it is: 16px (1rem) on the page, 12px inside a container.
The containers set `--salmon-group-gap` for that, so a Card body that holds
a form needs no gap props:

```tsx
<Card>
  <Card.Body>
    <Stack>
      <Grid columns={4}>{/* fields, 12px apart */}</Grid>
      <ButtonGroup attached={false}>{/* buttons, 8px apart */}</ButtonGroup>
    </Stack>
  </Card.Body>
</Card>
```

A `gap` prop or the `--salmon-stack-gap` and `--salmon-grid-gap` variables
still win. A Stack directly inside a Container keeps the Container's gutter.

## Alignment

Inside one container, every band starts and ends on the same line: the
container inset. In a Data Grid the toolbar, the group panel, the header,
the cells and the pager all pad their sides by the cells' inline padding,
so the first toolbar button, the header text, the cell text and the first
pager button share a left edge, and the page information at the end of the
pager shares the right edge. The toolbar and the pager are the same height
(a 32px control row with 8px above and below).

Buttons line up by their box, the edge you see on hover or on a filled
button. A ghost icon button's glyph sits inside that box by the button's
own padding, so the first icons of the toolbar and of the pager line up
with each other.

A Dialog or Drawer pads its parts the same way: the title, the
description, the body and the footer share the 12px inline inset; title to
body, body to footer and the edges are 12px, title to description 4px.

Tabs placed in a container keep that line. A TabPanel pads 12px on every
side on the page, but inside a box that already pads its content (a Card
body, a Dialog or Drawer body, a Popover, an Accordion panel, a Dashboard
panel, another TabPanel) it adds no padding: the title, the first tab and
the panel content start on the container's 12px inset, the content ends on
it, and the container's own padding is the space after the content (12px
to the Dialog footer's buttons, or to the bottom edge). The panel keeps
12px from the tab list, on whichever side the tab list is. A Data Grid in
a `TabPanel fill` lines up the same way: its frame on the inset, its pager
12px above the footer's buttons, as far as any other content.

## Density

`density: 'compact'` shrinks the controls, not the layout. The page gutter
and the container insets stay the same. The bands of a Data Grid that line
up with its cells (the toolbar, the group panel, the adaptive bar, the
pager, detail rows and the loading row) read the same variable as the cells,
`--salmon-data-grid-cell-padding-inline`, so under compact density their
sides shrink with the cells (12px to 10px) and the edges stay on one line.
Toolbar items and pager buttons use the control padding, which density
sets too.

## The two numberings

Two numbered scales exist, and they do not match:

| | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--salmon-space-N` | 0 | 2px | 4px | 8px | 12px | 16px | 24px | 32px | 48px |
| Stack and Grid `gap={N}` | 0 | 4px | 8px | 12px | 16px | 20px | 24px | 28px | 32px |

- `--salmon-space-N` is the theme's spacing for component stylesheets. Its
  steps are not even: they are the values the levels above use.
- The `gap` prop of [`Stack`](/docs/layout/stack#gap) and
  [`Grid`](/docs/layout/grid) counts steps of 0.25rem. `gap={3}` is 12px,
  `--salmon-space-3` is 8px. Pass a token as a string to use it:
  `gap="var(--salmon-space-4)"`.

Component stylesheets use only the `--salmon-space-*` and
`--salmon-control-padding-*` values; a length outside those is geometry
(an icon size, a border, a touch target), not spacing.

## Exceptions

Some components keep tighter spacing on purpose:

- Menus, list boxes, dropdown and time lists, tree views and the date
  range presets are lists: a 4px inset around rows that carry their own
  padding.
- Toolbars of icon buttons (Toolbar and AppBar, the rich text, Markdown,
  PDF viewer and image editor toolbars, the chart zoom and map buttons, the
  Data Grid row commands) keep the buttons 4px apart or less, so the icons
  read as one group.
- Segmented controls (ToggleButtonGroup `attached`, the Scheduler view
  switcher, the QueryBuilder And/Or switch, the pager page numbers) keep
  their segments 2px apart or joined.
- Tooltips are 4px by 8px; the Slider value label and the Rating tooltip
  are 2px by 8px.
- The last icon button of a Data Grid heading (the filter funnel or the
  column menu) lines up by its glyph, not its box: the glyph ends on the
  column's text line, as end-aligned cell text and the sort arrow do, and
  its hover box reaches 4px into the heading's end padding. The menu at the
  top of the Excel filter dialog is a list, so its rows reach 4px from the
  dialog's edges and their icons start on the 12px inset.
- An EmptyState and the Data Grid's empty row keep a 24px block padding.
- Badges keep a 6px inline padding, so a one-digit count stays square in
  its 20px height.
- Dense canvases (calendar days, Scheduler events and cells, Gantt bars,
  Kanban cards, chart legends and labels, Chat messages and the editing
  surfaces of the editors) keep their own compact metrics.
- The AppBar keeps its 8px inline padding, and `--salmon-space-N` keeps its
  uneven steps; neither changes here.

## For component authors

New and changed components follow the levels above: the container inset
on every side of a framed or filled box, 12px between its groups, 8px
between the controls of a row, 4px from a label to its field and 8px from
an icon to its text. A container that pads its content sets
`--salmon-group-gap: var(--salmon-space-4)` on the padded element, and
`--salmon-parent-inset` to its inline padding, so a panel inside (a
TabPanel) does not pad the same sides again; a framed box whose content
touches the frame sets it to `0px`. A band
that has to line up with a Data Grid's cells reads
`--salmon-data-grid-cell-padding-inline`. Anything that does not fit goes
into the exceptions above with its reason.
