// Grid: a layout grid for form fields and cards (not a data table). Up to
// `columns` equal columns; it drops columns when its own width cannot fit
// them at the minimum column width, down to one. Pure CSS (auto-fill tracks
// with a computed minimum), so it follows the space it gets in a Dialog, a
// Drawer or a page, not the viewport. A plain element with a class: no
// hooks, no context, no 'use client', so it renders in React Server
// Components.

import type { CSSProperties, HTMLAttributes, ReactElement, Ref } from 'react';
import { spacing, type SpacingValue } from '../internal/spacing.js';

/** A gap: spacing steps of 0.25rem (`4` is 1rem), or a CSS length. */
export type GridGap = SpacingValue;

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  /** The most columns, when the grid is wide enough. Default `2`. */
  readonly columns?: number | undefined;
  /** Space between rows and columns: spacing steps of 0.25rem, or a CSS length. Default `4` (1rem). */
  readonly gap?: GridGap | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Layout grid (`.salmon-grid`): up to `columns` equal columns, fewer when narrow. */
export function Grid(props: GridProps): ReactElement {
  const { columns, gap, className, style, ...rest } = props;
  // Own variables: set on this grid only, so a nested Grid keeps its defaults.
  const vars: Record<string, string | number> = {};
  if (columns !== undefined) vars['--salmon-grid-own-columns'] = columns;
  if (gap !== undefined) vars['--salmon-grid-own-gap'] = spacing(gap);
  const computed = columns === undefined && gap === undefined ? style : ({ ...vars, ...style } as CSSProperties);
  return <div {...rest} className={className ? `salmon-grid ${className}` : 'salmon-grid'} style={computed} />;
}

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  /** `'full'`: the item takes a whole row at every column count (a TextArea, a section title). */
  readonly span?: 'full' | undefined;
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

/** A Grid cell (`.salmon-grid-item`) for spanning a row or aligning one item. */
export function GridItem(props: GridItemProps): ReactElement {
  const { span, align, className, ...rest } = props;
  return <div {...rest} className={className ? `salmon-grid-item ${className}` : 'salmon-grid-item'} data-span={span} data-align={align} />;
}

Grid.Item = GridItem;
