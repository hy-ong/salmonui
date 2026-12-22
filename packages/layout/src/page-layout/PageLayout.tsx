// PageLayout: the frame of a page without a sidebar (a header, the content, a
// footer), at least as tall as the screen, so a short page keeps its footer
// at the bottom. With a sidebar the frame is SidebarLayout from
// @salmonui/navigation; its main area can hold a PageLayout for a footer.
// Plain elements with classes: no hooks, no context, no 'use client', so it
// renders in React Server Components.

import type { HTMLAttributes, ReactElement, Ref } from 'react';

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

export interface PageLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Minimum block size: a number of pixels or a CSS length. Default
   * `'100dvh'`, the screen; `'100%'` fills a parent of definite height (the
   * main area of a SidebarLayout).
   */
  readonly minHeight?: number | string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Page frame (`.salmon-page-layout`): a column whose content takes the height the header and the footer leave. */
export function PageLayout(props: PageLayoutProps): ReactElement {
  const { minHeight, className, style, ...rest } = props;
  return <div {...rest} className={cx('salmon-page-layout', className)} style={minHeight === undefined ? style : { minBlockSize: minHeight, ...style }} />;
}

export interface PageHeaderProps extends HTMLAttributes<HTMLElement> {
  /** Keeps the header at the top while the page scrolls. */
  readonly sticky?: boolean | undefined;
  readonly ref?: Ref<HTMLElement> | undefined;
}

/** Header bar (`<header class="salmon-page-layout-header">`), a row with the size of an app bar. */
export function PageHeader(props: PageHeaderProps): ReactElement {
  const { sticky, className, ...rest } = props;
  return <header {...rest} className={cx('salmon-page-layout-header', className)} data-sticky={sticky ? '' : undefined} />;
}

export interface PageContentProps extends HTMLAttributes<HTMLElement> {
  readonly ref?: Ref<HTMLElement> | undefined;
}

/** Content (`<main class="salmon-page-layout-content">`) without padding of its own: put a Container inside. */
export function PageContent(props: PageContentProps): ReactElement {
  const { className, ...rest } = props;
  return <main {...rest} className={cx('salmon-page-layout-content', className)} />;
}

export interface PageFooterProps extends HTMLAttributes<HTMLElement> {
  readonly ref?: Ref<HTMLElement> | undefined;
}

/** Footer (`<footer class="salmon-page-layout-footer">`) in secondary text, after the content. */
export function PageFooter(props: PageFooterProps): ReactElement {
  const { className, ...rest } = props;
  return <footer {...rest} className={cx('salmon-page-layout-footer', className)} />;
}

PageLayout.Header = PageHeader;
PageLayout.Content = PageContent;
PageLayout.Footer = PageFooter;
