// Container: a page content wrapper that only spaces its children: padding
// on both axes and a maximum inline size, centered. Layout inside it (grid,
// flex) is plain CSS. A plain element with a class: no hooks, no context, no
// 'use client', so it renders in React Server Components.

import type { CSSProperties, HTMLAttributes, ReactElement, Ref } from 'react';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Maximum inline size, padding included: a number of pixels or a CSS
   * length (`'72rem'`), or `'none'` for the full width. Default the
   * `--salmon-container-max-inline-size` variable, else `1536px`.
   */
  readonly maxWidth?: number | string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Page content wrapper (`.salmon-container`): padding, and a centered maximum inline size. */
export function Container(props: ContainerProps): ReactElement {
  const { maxWidth, className, style, ...rest } = props;
  const computed: CSSProperties | undefined = maxWidth === undefined ? style : { maxInlineSize: maxWidth, ...style };
  return <div {...rest} className={className ? `salmon-container ${className}` : 'salmon-container'} style={computed} />;
}
