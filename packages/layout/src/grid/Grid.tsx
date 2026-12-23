// Grid: a layout grid for form fields and cards (not a data table). Up to
// `columns` equal columns; it drops columns when its own width cannot fit
// them at the minimum column width, down to one. Pure CSS (auto-fill tracks
// with a computed minimum), so it follows the space it gets in a Dialog, a
// Drawer or a page, not the viewport.
//
// Items with a numeric `span` turn the Grid into a fixed column system (12
// or 24 columns): the columns never drop, and the items are a wrapping flex
// row whose widths count columns, so `offset`, `justify` and `wrap` work as
// they do in a row of columns. `columns`, `span`, `offset` and `order` then
// take a value per viewport breakpoint. A plain element with a class: no
// hooks, no context, no 'use client', so it renders in React Server
// Components.

import type { CSSProperties, HTMLAttributes, ReactElement, Ref } from 'react';
import { BREAKPOINTS, type Responsive } from '../internal/breakpoints.js';
import { spacing, type SpacingValue } from '../internal/spacing.js';

/** A gap: spacing steps of 0.25rem (`4` is 1rem), or a CSS length. */
export type GridGap = SpacingValue;

type Vars = Record<string, string | number>;

/**
 * Writes `value` as `--salmon-grid-own-<name>`, and a value per breakpoint
 * also as `-sm` to `-2xl`, each filled from the next smaller one, so the
 * stylesheet reads exactly one variable per breakpoint.
 */
function assign(vars: Vars, name: string, value: Responsive<number> | undefined): void {
  if (value === undefined) return;
  const own = `--salmon-grid-own-${name}`;
  if (typeof value === 'number') {
    vars[own] = value;
    return;
  }
  let last = value.base;
  if (last !== undefined) vars[own] = last;
  for (const [breakpoint] of BREAKPOINTS) {
    last = value[breakpoint] ?? last;
    if (last !== undefined) vars[`${own}-${breakpoint}`] = last;
  }
}

/** The breakpoints where the item's span is 0, for `data-hidden`; undefined when there is none. */
function hiddenAt(span: GridItemProps['span']): string | undefined {
  if (span === undefined || span === 'full') return undefined;
  let last = typeof span === 'number' ? span : span.base;
  const hidden = last === 0 ? ['base'] : [];
  for (const [breakpoint] of BREAKPOINTS) {
    if (typeof span === 'object') last = span[breakpoint] ?? last;
    if (last === 0) hidden.push(breakpoint);
  }
  return hidden.length ? hidden.join(' ') : undefined;
}

const styled = (vars: Vars, style: CSSProperties | undefined): CSSProperties | undefined => (Object.keys(vars).length ? ({ ...vars, ...style } as CSSProperties) : style);

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The most columns, when the grid is wide enough. Default `2`. An object
   * sets the exact number per viewport breakpoint (`{ base: 1, md: 3 }`)
   * instead: the Grid then never drops columns by its own width. With
   * numeric `Grid.Item` spans it is the column count they are parts of
   * (`columns={24}`).
   */
  readonly columns?: Responsive<number> | undefined;
  /** Space between rows and columns: spacing steps of 0.25rem, or a CSS length. Default `4` (1rem). */
  readonly gap?: GridGap | undefined;
  /** Space between rows; wins over `gap`. */
  readonly rowGap?: GridGap | undefined;
  /** Space between columns; wins over `gap`. */
  readonly columnGap?: GridGap | undefined;
  /** Block alignment of the items in their row. Default `'stretch'`. */
  readonly align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' | undefined;
  /** With numeric spans: distribution of the items of a row that does not fill the columns. Default `'start'`. */
  readonly justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' | undefined;
  /** With numeric spans: `false` keeps every item on one row, which overflows when the spans add up to more than `columns`. Default `true`. */
  readonly wrap?: boolean | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Layout grid (`.salmon-grid`): up to `columns` equal columns, fewer when narrow. */
export function Grid(props: GridProps): ReactElement {
  const { columns, gap, rowGap, columnGap, align, justify, wrap, className, style, ...rest } = props;
  // Own variables: set on this grid only, so a nested Grid keeps its defaults.
  const vars: Vars = {};
  assign(vars, 'columns', columns);
  if (gap !== undefined) vars['--salmon-grid-own-gap'] = spacing(gap);
  if (rowGap !== undefined) vars['--salmon-grid-own-row-gap'] = spacing(rowGap);
  if (columnGap !== undefined) vars['--salmon-grid-own-column-gap'] = spacing(columnGap);
  return (
    <div
      {...rest}
      className={className ? `salmon-grid ${className}` : 'salmon-grid'}
      style={styled(vars, style)}
      data-responsive={typeof columns === 'object' ? '' : undefined}
      data-align={align}
      data-justify={justify}
      data-nowrap={wrap === false ? '' : undefined}
    />
  );
}

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `'full'`: the item takes a whole row at every column count (a TextArea, a
   * section title). A number: how many of the Grid's `columns` it takes, at
   * most all of them, or one number per viewport breakpoint
   * (`{ base: 24, md: 12 }`); `0` hides the item. A numeric span, `offset`,
   * `order`, `grow` or `basis` on any item
   * keeps the Grid at its `columns` instead of dropping them.
   */
  readonly span?: 'full' | Responsive<number> | undefined;
  /** Columns left empty before the item. Default 0. */
  readonly offset?: Responsive<number> | undefined;
  /** Visual position among the items (CSS `order`); reading and Tab order stay the DOM's. Default 0. */
  readonly order?: Responsive<number> | undefined;
  /**
   * Takes a share of the space its row has left: `true` is one share, a number
   * that many. Without a `span` or `basis` the item starts from no width.
   */
  readonly grow?: boolean | number | undefined;
  /**
   * Inline size of the item instead of a number of columns: pixels, a CSS
   * length, or `'auto'` for the size of its content. Wins over `span`.
   */
  readonly basis?: number | string | undefined;
  /**
   * Block alignment of the item in its row. Default: the item fills the row
   * height, its content at the top. `'end'` lines the item's bottom up with
   * the row's bottom: a Switch or Checkbox beside a labelled field then sits
   * level with that field's input (while no field in the row shows a message
   * below its input).
   */
  readonly align?: 'start' | 'center' | 'end' | 'stretch' | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** A Grid cell (`.salmon-grid-item`) for spanning columns or a row, moving or aligning one item. */
export function GridItem(props: GridItemProps): ReactElement {
  const { span, offset, order, grow, basis, align, className, style, ...rest } = props;
  const vars: Vars = {};
  if (span !== 'full') assign(vars, 'span', span);
  assign(vars, 'offset', offset);
  assign(vars, 'order', order);
  if (grow) vars['--salmon-grid-own-grow'] = Number(grow);
  if (basis !== undefined) vars['--salmon-grid-own-basis'] = typeof basis === 'number' ? `${basis}px` : basis;
  else if (grow && span === undefined) vars['--salmon-grid-own-basis'] = '0px';
  const cells = Object.keys(vars).length > 0;
  const responsive = [span, offset, order].some((value) => typeof value === 'object');
  return (
    <div
      {...rest}
      className={className ? `salmon-grid-item ${className}` : 'salmon-grid-item'}
      style={styled(vars, style)}
      data-span={span === 'full' ? span : undefined}
      data-cells={cells ? '' : undefined}
      data-flex={grow || basis !== undefined ? '' : undefined}
      data-hidden={hiddenAt(span)}
      data-responsive={responsive ? '' : undefined}
      data-align={align}
    />
  );
}

Grid.Item = GridItem;
