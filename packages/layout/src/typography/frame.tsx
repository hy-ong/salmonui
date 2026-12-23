// Markup shared by the server and client renders: the text decorations and the
// element with its controls. No hooks.

import { createElement, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import type { TypographyRenderProps } from './Typography.js';

export type TypographyKind = 'text' | 'title' | 'paragraph' | 'link';
export type TypographyMark = 'strong' | 'em' | 'u' | 'del' | 'code' | 'mark' | 'kbd';

/** `node` wrapped in the elements of `marks`, the first one outermost. */
export function decorate(node: ReactNode, marks: readonly TypographyMark[]): ReactNode {
  return marks.reduceRight((inner, Mark) => <Mark>{inner}</Mark>, node);
}

export interface FrameOptions {
  readonly tag: string;
  readonly kind: TypographyKind;
  readonly rootProps: TypographyRenderProps;
  readonly render: ((props: TypographyRenderProps) => ReactElement) | undefined;
  /** The element has (or may get) controls. */
  readonly row: boolean;
  readonly content: ReactNode;
  readonly start?: ReactNode;
  readonly end?: ReactNode;
  readonly rowClassName?: string | undefined;
  readonly rowStyle?: CSSProperties | undefined;
  /** Attributes a Title or Link row shares with its element. */
  readonly rowData?: Record<`data-${string}`, string | undefined> | undefined;
}

/**
 * The element with its controls inside, after or before the content. A link or
 * heading keeps them outside, in a row around it: interactive content is not
 * allowed in a link, and would become part of a heading's name.
 */
export function frame(options: FrameOptions): ReactElement {
  const { tag, kind, rootProps, render, row, content, start = null, end = null, rowClassName, rowStyle, rowData } = options;
  const outside = row && (kind === 'title' || kind === 'link');
  const props: TypographyRenderProps = {
    ...rootProps,
    children: outside ? (
      content
    ) : (
      <>
        {start}
        {content}
        {end}
      </>
    ),
  };
  const element = render ? render(props) : createElement(tag, props);
  if (!outside) return element;
  const Row = kind === 'title' ? 'div' : 'span';
  return (
    <Row {...rowData} className={rowClassName ? `salmon-typography-row ${rowClassName}` : 'salmon-typography-row'} style={rowStyle} data-kind={kind}>
      {start}
      {element}
      {end}
    </Row>
  );
}
