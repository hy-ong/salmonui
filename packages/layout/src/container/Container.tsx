// Container: a page content wrapper that only spaces its children: padding
// on both axes and a stepped maximum inline size, centered. Layout inside it
// (grid, flex) is plain CSS. Plain elements with classes: no hooks, no
// context, no 'use client', so it renders in React Server Components.
//
// Two elements, because an element cannot query its own size: the outer
// `.salmon-container-frame` is a size container as wide as the space the
// Container gets, and the inner `.salmon-container` steps its maximum width
// by that width with @container rules. The inner element is the Container:
// className, style, ref and the other props land there.

import type { CSSProperties, HTMLAttributes, ReactElement, Ref } from 'react';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Maximum inline size, padding included: a number of pixels or a CSS
   * length (`'72rem'`), or `'none'` for the full width. Default the
   * `--salmon-container-max-inline-size` variable, else steps by the
   * available width: the full width below 640px, then 640, 768, 1024,
   * 1280 and 1536px.
   */
  readonly maxWidth?: number | string | undefined;
  /** The inner `.salmon-container` element (the padded, capped box). */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Page content wrapper (`.salmon-container` in `.salmon-container-frame`): padding, and a centered maximum inline size stepped by the available width. */
export function Container(props: ContainerProps): ReactElement {
  const { maxWidth, className, style, ...rest } = props;
  const computed: CSSProperties | undefined = maxWidth === undefined ? style : { maxInlineSize: maxWidth, ...style };
  return (
    <div className="salmon-container-frame">
      <div {...rest} className={className ? `salmon-container ${className}` : 'salmon-container'} style={computed} />
    </div>
  );
}
