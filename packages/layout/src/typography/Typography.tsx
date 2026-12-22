// Typography: Text, Title, Paragraph and Link. No hooks and no 'use client':
// without `copyable` or `truncate` they render plain elements, so they work in
// React Server Components. With either one the client component in
// interactive.tsx renders the same element and adds the behavior.

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { TypographyInteractive } from './interactive.js';
import { decorate, frame, type TypographyKind, type TypographyMark } from './frame.js';

export type TypographyTone = 'neutral' | 'secondary' | 'primary' | 'info' | 'success' | 'warning' | 'danger';

/** Props computed for the element (spread them in `render`). */
export interface TypographyRenderProps extends HTMLAttributes<HTMLElement> {
  readonly ref?: Ref<HTMLElement> | undefined;
  readonly [data: `data-${string}`]: string | number | boolean | undefined;
}

/** Props of the copy button, passed to `renderButton`. */
export type CopyButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export interface CopyableOptions {
  /** The copied string, or a function returning it. Default the text content. */
  readonly text?: string | (() => string | Promise<string>) | undefined;
  /** Default `'text/plain'`. */
  readonly format?: 'text/plain' | 'text/html' | undefined;
  /** Replaces the copy icon. */
  readonly icon?: ReactNode;
  /** Replaces the check mark shown after copying. */
  readonly copiedIcon?: ReactNode;
  /** The button's title and accessible name. `false`: no title (the name stays). */
  readonly tooltip?: false | { readonly copy?: string | undefined; readonly copied?: string | undefined } | undefined;
  /** After the text reached the clipboard. */
  readonly onCopy?: ((text: string) => void) | undefined;
  /** When reading or writing the text failed. */
  readonly onCopyError?: ((error: unknown) => void) | undefined;
  /** Renders the button: wrap it in a Tooltip or use another button. Spread `props` on it. */
  readonly renderButton?: ((props: CopyButtonProps, state: { copied: boolean }) => ReactElement) | undefined;
}

export interface TruncateOptions {
  /** Lines kept. Default 1. */
  readonly lines?: number | undefined;
  /** Kept after the ellipsis, and shown when nothing is cut. `children` must be a string or number. */
  readonly suffix?: string | undefined;
  /** Adds an expand button. `'collapsible'` also collapses again. */
  readonly expandable?: boolean | 'collapsible' | undefined;
  /** Controlled expanded state. */
  readonly expanded?: boolean | undefined;
  readonly defaultExpanded?: boolean | undefined;
  readonly onExpandedChange?: ((expanded: boolean) => void) | undefined;
  /** Content of the expand button. */
  readonly renderSymbol?: ((expanded: boolean) => ReactNode) | undefined;
  /** Native `title` while cut: `true` is the full text. */
  readonly tooltip?: boolean | string | undefined;
  /** Wraps the text element, for example in a `Tooltip`. */
  readonly renderTooltip?: ((content: ReactElement, state: { truncated: boolean; text: string }) => ReactElement) | undefined;
  /** When the text starts or stops being cut. */
  readonly onTruncatedChange?: ((truncated: boolean) => void) | undefined;
}

export interface TypographyLocaleText {
  /** Default `"Copy"`. */
  readonly copy?: string | undefined;
  /** Default `"Copied"`. */
  readonly copied?: string | undefined;
  /** Default `"Expand"`. */
  readonly expand?: string | undefined;
  /** Default `"Collapse"`. */
  readonly collapse?: string | undefined;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly typography?: TypographyLocaleText | undefined;
  }
}

interface TypographyBaseProps extends HTMLAttributes<HTMLElement> {
  /** Text color. Default inherits (Text), primary (Title, Paragraph) or the link color. */
  readonly tone?: TypographyTone | undefined;
  /** Muted, not selectable, `aria-disabled`; the copy and expand buttons are disabled. */
  readonly disabled?: boolean | undefined;
  readonly strong?: boolean | undefined;
  readonly italic?: boolean | undefined;
  readonly underline?: boolean | undefined;
  readonly strikethrough?: boolean | undefined;
  readonly code?: boolean | undefined;
  readonly mark?: boolean | undefined;
  readonly keyboard?: boolean | undefined;
  /** Adds a copy button. */
  readonly copyable?: boolean | CopyableOptions | undefined;
  /** Cuts the text to one or more lines. */
  readonly truncate?: boolean | TruncateOptions | undefined;
  /** Extra controls next to the text (an edit button). */
  readonly actions?: ReactNode;
  /** Side of the copy button and `actions`. Default `'end'`. */
  readonly actionsPlacement?: 'start' | 'end' | undefined;
  readonly localeText?: TypographyLocaleText | undefined;
  /** Renders another root element with the computed props. */
  readonly render?: ((props: TypographyRenderProps) => ReactElement) | undefined;
  /** The text element. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

export interface TextProps extends TypographyBaseProps {
  /** Default: inherits the surrounding size. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
}

export interface TitleProps extends Omit<TypographyBaseProps, 'strong'> {
  /** Heading level, `<h1>` to `<h5>`. Default 1. */
  readonly level?: 1 | 2 | 3 | 4 | 5 | undefined;
}

export interface ParagraphProps extends TypographyBaseProps {
  /** Default `'md'`. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
}

export interface LinkProps extends TypographyBaseProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof HTMLAttributes<HTMLAnchorElement>> {
  /** Default: inherits the surrounding size. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
}

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/** Text (`.salmon-typography`, `data-kind="text"`), a `<span>`. */
export function Text({ size, ...props }: TextProps): ReactElement {
  return typography('span', 'text', props, { 'data-size': size });
}

/** Title (`data-kind="title"`, `data-level`), a heading. */
export function Title({ level = 1, ...props }: TitleProps): ReactElement {
  return typography(`h${level}`, 'title', props, { 'data-level': level });
}

/** Paragraph (`data-kind="paragraph"`), a `<p>`. */
export function Paragraph({ size = 'md', ...props }: ParagraphProps): ReactElement {
  return typography('p', 'paragraph', props, { 'data-size': size });
}

/** Link (`data-kind="link"`), an `<a>`. */
export function Link({ size, ...props }: LinkProps): ReactElement {
  const { href, onClick, target, rel, ...rest } = props;
  const anchor = props.disabled
    ? { role: 'link', target, rel }
    : { href, onClick, target, rel: rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined) };
  return typography('a', 'link', { ...rest, ...anchor }, { 'data-size': size });
}

function typography(tag: string, kind: TypographyKind, props: TypographyBaseProps, data: Record<`data-${string}`, string | number | undefined>): ReactElement {
  const { tone, disabled, strong, italic, underline, strikethrough, code, mark, keyboard, copyable, truncate, actions, actionsPlacement = 'end', localeText, render, children, className, ...rest } = props;
  // Outermost first.
  const marks: TypographyMark[] = [];
  if (strong) marks.push('strong');
  if (italic) marks.push('em');
  if (underline) marks.push('u');
  if (strikethrough) marks.push('del');
  if (code) marks.push('code');
  if (mark) marks.push('mark');
  if (keyboard) marks.push('kbd');
  const rootProps: TypographyRenderProps = {
    ...rest,
    ...data,
    className: cx('salmon-typography', className),
    'data-kind': kind,
    'data-tone': tone,
    'data-disabled': disabled ? '' : undefined,
    'aria-disabled': disabled || rest['aria-disabled'],
  };
  if (copyable || truncate) {
    return (
      <TypographyInteractive
        tag={tag}
        kind={kind}
        rootProps={rootProps}
        marks={marks}
        copyable={copyable}
        truncate={truncate}
        actions={actions}
        actionsPlacement={actionsPlacement}
        disabled={disabled}
        localeText={localeText}
        render={render}
      >
        {children}
      </TypographyInteractive>
    );
  }
  const hasActions = actions !== undefined && actions !== null && actions !== false;
  const decorated = decorate(children, marks);
  const controls = hasActions ? <span className="salmon-typography-controls">{actions}</span> : null;
  return frame({
    tag,
    kind,
    rootProps,
    render,
    row: hasActions,
    content: hasActions ? <span className="salmon-typography-content">{decorated}</span> : decorated,
    start: actionsPlacement === 'start' ? controls : null,
    end: actionsPlacement === 'end' ? controls : null,
  });
}
