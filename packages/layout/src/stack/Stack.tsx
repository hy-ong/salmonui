// Stack: lays its children out in one column (or one row) with a gap. A
// plain element with a class: no hooks, no context, no 'use client', so it
// renders in React Server Components. `Stack.Item grow` fills the space left.

import type { CSSProperties, HTMLAttributes, ReactElement, Ref } from 'react';
import { spacing, type SpacingValue } from '../internal/spacing.js';

/**
 * A gap: a number counts 0.25rem spacing steps (`4` is 1rem, 16px at the
 * default font size); a string is any CSS length, used as is.
 */
export type StackGap = SpacingValue;

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  /** `'vertical'` (default) stacks the children in a column; `'horizontal'` puts them in a row. */
  readonly direction?: 'vertical' | 'horizontal' | undefined;
  /** Space between the children: spacing steps of 0.25rem, or a CSS length. Default `4` (1rem). */
  readonly gap?: StackGap | undefined;
  /** Cross-axis alignment of the children. Default `'stretch'` (full width in a column). */
  readonly align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' | undefined;
  /** Main-axis distribution of the children. Default `'start'`. */
  readonly justify?: 'start' | 'center' | 'end' | 'between' | undefined;
  /** Wraps the children onto more lines when they do not fit. */
  readonly wrap?: boolean | undefined;
  /**
   * With `direction="horizontal"`: while the Stack's own inline size is below
   * this width (a number of pixels or a CSS length, `'40rem'`), every child
   * takes a full line, as in a vertical Stack. Pure CSS: the children wrap,
   * so it follows the space the Stack gets, not the viewport. In the row,
   * the children's minimum inline size is 0.
   */
  readonly verticalBelow?: number | string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Stack (`.salmon-stack`): a flex column or row with a gap. */
export function Stack(props: StackProps): ReactElement {
  const { direction, gap, align, justify, wrap, verticalBelow, className, style, ...rest } = props;
  const own: Record<string, string> = {};
  if (gap !== undefined) own['gap'] = spacing(gap);
  // Own variable: set on this Stack only, so a nested Stack keeps its own rule.
  if (verticalBelow !== undefined) own['--salmon-stack-own-vertical-below'] = typeof verticalBelow === 'number' ? `${verticalBelow}px` : verticalBelow;
  const computed = gap === undefined && verticalBelow === undefined ? style : ({ ...own, ...style } as CSSProperties);
  return (
    <div
      {...rest}
      className={className ? `salmon-stack ${className}` : 'salmon-stack'}
      style={computed}
      data-direction={direction}
      data-align={align}
      data-justify={justify}
      data-wrap={wrap ? '' : undefined}
      data-vertical-below={verticalBelow === undefined ? undefined : ''}
    />
  );
}

export interface StackItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Takes the space left on the main axis (and lets its content shrink into it). */
  readonly grow?: boolean | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** A Stack child (`.salmon-stack-item`); `grow` makes it fill the space left. */
export function StackItem(props: StackItemProps): ReactElement {
  const { grow, className, ...rest } = props;
  return <div {...rest} className={className ? `salmon-stack-item ${className}` : 'salmon-stack-item'} data-grow={grow ? '' : undefined} />;
}

Stack.Item = StackItem;
