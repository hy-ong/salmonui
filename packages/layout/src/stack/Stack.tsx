// Stack: lays its children out in one column (or one row) with a gap. A
// plain element with a class: no hooks, no context, no 'use client', so it
// renders in React Server Components. `Stack.Item grow` fills the space left.

import { Children, Fragment, isValidElement, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { spacing, type SpacingValue } from '../internal/spacing.js';

/**
 * A gap: a number counts 0.25rem spacing steps (`4` is 1rem, 16px at the
 * default font size); a string is any CSS length, used as is.
 */
export type StackGap = SpacingValue;

/** Props `Stack` computes for its root (spread them in `render`; the `ref` is among them). */
export type StackRenderProps = HTMLAttributes<HTMLElement> & {
  readonly 'data-direction'?: 'vertical' | 'horizontal' | undefined;
};

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  /** `'vertical'` (default) stacks the children in a column; `'horizontal'` puts them in a row. */
  readonly direction?: 'vertical' | 'horizontal' | undefined;
  /** Space between the children: spacing steps of 0.25rem, or a CSS length. Default `4` (1rem); directly inside a Container, the Container's gutter. */
  readonly gap?: StackGap | undefined;
  /** Space between rows (the lines of a wrapped row, the children of a column); wins over `gap`. */
  readonly rowGap?: StackGap | undefined;
  /** Space between columns (the children of a row); wins over `gap`. */
  readonly columnGap?: StackGap | undefined;
  /** Cross-axis alignment of the children. Default `'stretch'` (full width in a column). */
  readonly align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' | undefined;
  /** Main-axis distribution of the children. Default `'start'`. */
  readonly justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' | undefined;
  /** Wraps the children onto more lines when they do not fit; `'reverse'` adds the lines upward (in a column, toward the inline start). */
  readonly wrap?: boolean | 'reverse' | undefined;
  /**
   * Decorative content between every two children (a rule, a dot, a slash),
   * each in an `aria-hidden` `.salmon-stack-separator`. Empty children
   * (`null`, `false`) get none; a Fragment counts as one child.
   */
  readonly separator?: ReactNode;
  /** Renders another root element (`<ul>`, `<nav>`, `<section>`) with the computed props. Default `<div>`. */
  readonly render?: ((props: StackRenderProps) => ReactElement) | undefined;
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
  const { direction, gap, rowGap, columnGap, align, justify, wrap, verticalBelow, separator, render, className, style, children, ...rest } = props;
  const own: Record<string, string> = {};
  // Longhands only, once one axis is set: React does not mix them with the shorthand.
  if (rowGap === undefined && columnGap === undefined) {
    if (gap !== undefined) own['gap'] = spacing(gap);
  } else {
    const row = rowGap ?? gap;
    const column = columnGap ?? gap;
    if (row !== undefined) own['rowGap'] = spacing(row);
    if (column !== undefined) own['columnGap'] = spacing(column);
  }
  // Own variable: set on this Stack only, so a nested Stack keeps its own rule.
  if (verticalBelow !== undefined) own['--salmon-stack-own-vertical-below'] = typeof verticalBelow === 'number' ? `${verticalBelow}px` : verticalBelow;
  const computed = {
    ...rest,
    className: className ? `salmon-stack ${className}` : 'salmon-stack',
    style: Object.keys(own).length ? ({ ...own, ...style } as CSSProperties) : style,
    'data-direction': direction,
    'data-align': align,
    'data-justify': justify,
    'data-wrap': wrap ? (wrap === 'reverse' ? wrap : '') : undefined,
    'data-vertical-below': verticalBelow === undefined ? undefined : '',
    children: separator == null || separator === false ? children : separated(children, separator),
  };
  return render ? render(computed) : <div {...computed} />;
}

/** The children with a separator before each but the first. `toArray` drops empty children and gives every element a key. */
const separated = (children: ReactNode, separator: ReactNode): ReactNode =>
  Children.toArray(children).map((child, index) => (
    <Fragment key={isValidElement(child) ? child.key : index}>
      {index ? (
        <div className="salmon-stack-separator" aria-hidden="true">
          {separator}
        </div>
      ) : null}
      {child}
    </Fragment>
  ));

export interface StackItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Takes the space left on the main axis (and lets its content shrink into it). */
  readonly grow?: boolean | undefined;
  /**
   * Minimum size on the Stack's main axis (block size in a vertical Stack,
   * inline size in a horizontal one): a number of pixels or a CSS length.
   * A `grow` item otherwise shrinks to 0 when the Stack is short of room;
   * with `minSize` it keeps this size and the Stack overflows, so its
   * scrolling ancestor scrolls. Default: none.
   */
  readonly minSize?: number | string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** A Stack child (`.salmon-stack-item`); `grow` makes it fill the space left. */
export function StackItem(props: StackItemProps): ReactElement {
  const { grow, minSize, className, style, ...rest } = props;
  // Own variable, gated by data-min-size: a nested Stack.Item that inherits it ignores it.
  const computed = minSize === undefined ? style : ({ '--salmon-stack-item-own-min-size': typeof minSize === 'number' ? `${minSize}px` : minSize, ...style } as CSSProperties);
  return (
    <div
      {...rest}
      className={className ? `salmon-stack-item ${className}` : 'salmon-stack-item'}
      style={computed}
      data-grow={grow ? '' : undefined}
      data-min-size={minSize === undefined ? undefined : ''}
    />
  );
}

Stack.Item = StackItem;
