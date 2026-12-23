// Divider: a line between content, horizontal or vertical, with an optional
// title. No hooks or context, so it renders in React Server Components. An
// untitled horizontal divider is an `<hr>`; a titled one keeps the title as
// plain text between two decorative lines, because the content of a
// separator is not read.

import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { spacing, type SpacingValue } from '../internal/spacing.js';

export type DividerVariant = 'solid' | 'dashed' | 'dotted';

export type DividerPart = 'line' | 'title';

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  /** `'horizontal'` (default) or `'vertical'` (a short line between inline content). */
  readonly orientation?: 'horizontal' | 'vertical' | undefined;
  /** Line style. Default `'solid'`. */
  readonly variant?: DividerVariant | undefined;
  /** The title, shown in the line. Horizontal only: a vertical divider ignores it. */
  readonly children?: ReactNode;
  /** Position of the title. Default `'center'`. */
  readonly titleAlign?: 'start' | 'center' | 'end' | undefined;
  /**
   * Length of the line between the near edge and the title with `titleAlign`
   * `'start'` or `'end'`: a number counts steps of 0.25rem, a string is a CSS
   * length. Default 5% of the width; `0` puts the title at the edge.
   */
  readonly titleOffset?: SpacingValue | undefined;
  /** Title in body text size and weight instead of the heading style. */
  readonly plain?: boolean | undefined;
  /**
   * Margin around the line. Horizontal (block axis): `'none'`, `'sm'` (0.5rem),
   * `'md'` (1rem, default) or `'lg'` (1.5rem). Vertical (inline axis): 0,
   * 0.25rem, 0.5rem (default) or 0.75rem.
   */
  readonly size?: 'none' | 'sm' | 'md' | 'lg' | undefined;
  /** Line width in px. Default 1. */
  readonly thickness?: number | undefined;
  /** Extra class of the parts of a titled divider. */
  readonly classNames?: Partial<Record<DividerPart, string>> | undefined;
  /** Inline style of the parts of a titled divider. */
  readonly styles?: Partial<Record<DividerPart, CSSProperties>> | undefined;
  /** The root element: `<hr>`, `<span>` (vertical) or `<div>` (titled). */
  readonly ref?: Ref<HTMLElement> | undefined;
}

/** Divider (`.salmon-divider`, `data-orientation`, `data-variant`, `data-size`). */
export function Divider(props: DividerProps): ReactElement {
  const { orientation = 'horizontal', variant = 'solid', children, titleAlign = 'center', titleOffset, plain, size = 'md', thickness, classNames, styles, className, style, ref, ...rest } = props;
  const own: Record<string, string> = {};
  if (thickness !== undefined) own['--salmon-divider-own-thickness'] = `${thickness}px`;
  const shared = {
    ...rest,
    className: cx('salmon-divider', className),
    'data-orientation': orientation,
    'data-variant': variant,
    'data-size': size,
  };

  if (orientation === 'vertical') {
    return <span {...shared} ref={ref} role="separator" aria-orientation="vertical" style={{ ...own, ...style } as CSSProperties} />;
  }
  if (children === undefined || children === null || children === false || children === '') {
    return <hr {...shared} ref={ref as Ref<HTMLHRElement>} style={{ ...own, ...style } as CSSProperties} />;
  }

  const offset = titleAlign === 'center' || titleOffset === undefined ? undefined : spacing(titleOffset);
  if (offset !== undefined) own['--salmon-divider-own-offset'] = offset;
  // At offset 0 the near line is left out, so it takes no gap either.
  const flush = offset !== undefined && parseFloat(offset) === 0;
  const line = <span className={cx('salmon-divider-line', classNames?.line)} style={styles?.line} aria-hidden="true" />;
  return (
    <div {...shared} ref={ref as Ref<HTMLDivElement>} data-title-align={titleAlign} data-plain={plain ? '' : undefined} style={{ ...own, ...style } as CSSProperties}>
      {flush && titleAlign === 'start' ? null : line}
      <span className={cx('salmon-divider-title', classNames?.title)} style={styles?.title}>
        {children}
      </span>
      {flush && titleAlign === 'end' ? null : line}
    </div>
  );
}
