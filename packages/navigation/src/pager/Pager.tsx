'use client';

// Standalone Pager: first / previous / `…` / numeric / `…` / next /
// last buttons (or previous / page field / next with `simple`), an optional
// page size control, an optional page field (`pageJump`) and the
// "1 of 10 pages (100 items)" info inside a `<nav>` landmark. The Data Grid
// pager's behaviour (page sets, keys, container-query layout,
// clamp) without `@salmonui/data-grid/engine`: the page count is
// `ceil(totalCount / pageSize)`. State is two scalars in React state when
// uncontrolled.

import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { useDisabled, useSize } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { pageSet } from '../internal/page-set.js';
import { pressSource, type PressSource } from '@salmonui/core/internal/press';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { DEV } from '@salmonui/core/internal/dev';
import { formatPagerText, PAGER_DEFAULT_LOCALE_TEXT, type PagerLocaleText } from './locale.js';
import { clampPage, DEFAULT_BUTTON_COUNT, DEFAULT_PAGE_SIZE, isCount, pageCountOf, pagerKeyCommand, pageSizeOptionsOf, resizedPage } from './model.js';

/** Input that caused a change; `'api'` is a call of the render context's `goToPage` / `setPageSize`. */
export type PagerSource = PressSource | 'api';

/** `onPageChange` event (frozen). `reason: 'pageSize'` when a page-size change clamped the page. */
export interface PagerPageChangeEvent {
  readonly page: number;
  readonly previousPage: number;
  readonly source: PagerSource;
  readonly reason: 'navigate' | 'pageSize';
}

/** `onBeforePageChange` event: `preventDefault()` keeps the current page. */
export interface PagerBeforePageChangeEvent extends PagerPageChangeEvent {
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** `onPageSizeChange` event (frozen); `page` is the page after the clamp. */
export interface PagerPageSizeChangeEvent {
  readonly pageSize: number;
  readonly previousPageSize: number;
  readonly page: number;
  readonly previousPage: number;
  readonly source: PagerSource;
}

/** `onBeforePageSizeChange` event: `preventDefault()` keeps the page size and page. */
export interface PagerBeforePageSizeChangeEvent extends PagerPageSizeChangeEvent {
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** Context of `renderPager` and `renderInfo` (the Data Grid context). */
export interface PagerRenderContext {
  readonly page: number;
  readonly pageSize: number;
  /** `null` while the total is unknown (`totalCount={null}`). */
  readonly pageCount: number | null;
  readonly totalCount: number | null;
  /** First and last item of the current page, 1-based; `[0, 0]` for an empty list, `null` while the total is unknown. */
  readonly range: readonly [number, number] | null;
  readonly hasNextPage: boolean;
  /** Goes to a page (clamped) through the same before / after events, `source: 'api'`. */
  goToPage(page: number): void;
  /** Sets the page size (`'all'` = the total) through the same events, `source: 'api'`. */
  setPageSize(pageSize: number | 'all'): void;
}

/** `renderPager` context: the render context plus the built-in pager content. */
export interface PagerTemplateContext extends PagerRenderContext {
  readonly defaultPager: ReactElement;
}

export interface PagerPageSizeOption {
  readonly value: number | 'all';
  readonly label: string;
}

/** `renderPageSize` context: everything a custom control (for example a `Select`) needs. */
export interface PagerPageSizeContext {
  /** The selected option (`'all'` when the page shows every item and `'all'` is offered). */
  readonly value: number | 'all';
  readonly options: readonly PagerPageSizeOption[];
  /** `localeText.pageSize`, for the control's accessible name. */
  readonly label: string;
  /** The pager is `disabled`; `setPageSize` then does nothing. */
  readonly disabled: boolean;
  setPageSize(pageSize: number | 'all'): void;
}

/** Props of a built-in item without `type`: spread them on a link to replace the button. */
export interface PagerItemProps {
  readonly className: string;
  readonly 'data-part': 'first' | 'previous' | 'previous-set' | 'number' | 'next-set' | 'next' | 'last';
  readonly 'data-page': number;
  readonly 'aria-label': string;
  readonly title?: string | undefined;
  readonly 'aria-current'?: 'page' | undefined;
  readonly 'aria-disabled'?: true | undefined;
  readonly style?: CSSProperties | undefined;
  readonly children: ReactNode;
}

/** `renderItem` context. */
export interface PagerItemContext {
  readonly type: 'page' | 'first' | 'previous' | 'next' | 'last' | 'previousSet' | 'nextSet';
  /** The page the item goes to. */
  readonly page: number;
  readonly current: boolean;
  readonly disabled: boolean;
  /** Accessible name. */
  readonly label: string;
  readonly props: PagerItemProps;
  readonly defaultItem: ReactElement;
}

/** Icons for the first / previous / next / last buttons; a missing entry keeps the built-in (mirrored in RTL) icon. */
export interface PagerIcons {
  readonly first?: ReactNode;
  readonly previous?: ReactNode;
  readonly next?: ReactNode;
  readonly last?: ReactNode;
}

export interface PagerProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'defaultValue'> {
  /** Button metrics: `'md'` (default) follows the control height, `'sm'` is a 24px button, `'lg'` the large control height (40px). */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  /** Aligns the whole row; omitted keeps the info text at the inline end. */
  readonly align?: 'start' | 'center' | 'end' | undefined;
  /** Blocks every user change; the render context's `goToPage` / `setPageSize` still work. */
  readonly disabled?: boolean | undefined;
  /** Renders nothing while the known total fits one page. */
  readonly hideOnSinglePage?: boolean | undefined;
  /**
   * Previous, a "page / page count" field and next only; `readOnly` shows the
   * page as text. The info shows only with `renderInfo`; `pageJump` is ignored.
   */
  readonly simple?: boolean | { readonly readOnly?: boolean | undefined } | undefined;
  /** Replaces one button at a time, for example with a router link. */
  readonly renderItem?: ((context: PagerItemContext) => ReactNode) | undefined;
  /** `title` on the buttons that show an icon or `…`. Default true. */
  readonly buttonTitles?: boolean | undefined;
  /** Current page button: `'solid'` (default) primary fill, `'outline'` a primary border on a tinted fill. */
  readonly variant?: 'solid' | 'outline' | undefined;
  /** Current page, 1-based (controlled). */
  readonly page?: number;
  /** Initial page when uncontrolled. Default 1. */
  readonly defaultPage?: number;
  /** Cancellable; fires before every user page change. */
  readonly onBeforePageChange?: (event: PagerBeforePageChangeEvent) => void;
  readonly onPageChange?: (event: PagerPageChangeEvent) => void;
  /** Items per page (controlled). */
  readonly pageSize?: number;
  /** Initial page size when uncontrolled. Default 10. */
  readonly defaultPageSize?: number;
  readonly onBeforePageSizeChange?: (event: PagerBeforePageSizeChangeEvent) => void;
  readonly onPageSizeChange?: (event: PagerPageSizeChangeEvent) => void;
  /**
   * Page size options; `true` = `[10, 20, 50, 100]`, `false` = no control.
   * Omitted: those four once the total is greater than `pageSizeThreshold`
   * (default 50), but not with an unknown total, with `simple`, or with a
   * `pageSize` prop without `onPageSizeChange`.
   */
  readonly pageSizeOptions?: boolean | readonly (number | 'all')[];
  /**
   * Shows the page size control only when the total is greater than this. With
   * `pageSizeOptions` given, the control also stays while the total is unknown.
   */
  readonly pageSizeThreshold?: number | undefined;
  /**
   * Adds a "Go to page" number field (`localeText.goToPage`): Enter or blur
   * goes to the typed page, clamped like the buttons; Escape or a value that
   * is not a number restores the current page. `goButton` adds a button after
   * the field (`true` = an arrow icon, or its content). Default false.
   */
  readonly pageJump?: boolean | { readonly goButton?: boolean | ReactNode };
  /** Numeric buttons shown at a time. Default 8. */
  readonly buttonCount?: number;
  /** Total items; `null` when unknown (then `hasNextPage` enables Next). */
  readonly totalCount: number | null;
  /** With `totalCount={null}`: whether a page after the current one exists. */
  readonly hasNextPage?: boolean;
  /** Shows the info text. Default `true`. */
  readonly showInfo?: boolean;
  /** Replaces the info text. */
  readonly renderInfo?: (context: PagerRenderContext) => ReactNode;
  /** Replaces the whole pager content inside the `<nav>`. */
  readonly renderPager?: (context: PagerTemplateContext) => ReactNode;
  /** Replaces the native page size `<select>` (for example with `Select` from `@salmonui/dropdowns/select`). */
  readonly renderPageSize?: (context: PagerPageSizeContext) => ReactNode;
  readonly localeText?: Partial<PagerLocaleText>;
  /** BCP 47 locale for plural rules of `localeText` messages. */
  readonly locale?: string;
  readonly icons?: PagerIcons;
  /** Content after the info text. */
  readonly children?: ReactNode;
  readonly ref?: Ref<HTMLElement>;
}

/** Calls an `onBefore*` handler with a cancellable copy of `fields`; true when it called `preventDefault()`. */
function vetoed<T extends object>(handler: ((event: T & { readonly defaultPrevented: boolean; preventDefault(): void }) => void) | undefined, fields: T): boolean {
  let prevented = false;
  handler?.(
    Object.freeze({
      ...fields,
      get defaultPrevented() {
        return prevented;
      },
      preventDefault() {
        prevented = true;
      },
    }),
  );
  return prevented;
}

type ButtonPart = 'first' | 'previous' | 'next' | 'last';

// size="sm" / "lg": the buttons, the page field and the size select read the control metrics (inline, so the stylesheet stays small).
const SIZE_SM = { '--salmon-control-height-md': '24px', '--salmon-control-padding-md': '6px' };
const SIZE_LG = { '--salmon-control-height-md': 'var(--salmon-control-height-lg, 40px)', '--salmon-control-padding-md': 'var(--salmon-control-padding-lg, 16px)' };

/**
 * `pageJump` and `simple`: shows the current page; the typed text is a draft
 * until Enter or blur commits it (as the PDF viewer's page field). A value
 * that is not a number restores the current page; `onCommit` clamps. `bare`
 * is the input alone, named by `label`.
 */
function PageJump(props: {
  readonly page: number;
  readonly label: string;
  readonly disabled: boolean;
  readonly bare?: boolean;
  readonly goButton?: ReactNode;
  readonly buttonTitle?: string | undefined;
  onCommit(page: number): void;
}): ReactElement {
  const { page, label, disabled, bare, goButton, buttonTitle, onCommit } = props;
  const [draft, setDraft] = useState<string | null>(null);
  const commit = (): void => {
    if (draft === null) return;
    setDraft(null);
    const n = Number.parseInt(draft, 10);
    if (Number.isFinite(n)) onCommit(n);
  };
  const input = (
    <input
      className="salmon-pager-jump-input"
      type="text"
      inputMode="numeric"
      aria-label={bare ? label : undefined}
      disabled={disabled}
      value={draft ?? String(page)}
      onChange={(e) => setDraft(e.target.value)}
      onFocus={(e) => e.currentTarget.select()}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
          // Inside a <form> Enter goes to the page; it does not submit the form.
          e.preventDefault();
          commit();
        } else if (e.key === 'Escape') setDraft(null);
      }}
    />
  );
  if (bare) return input;
  const field = (
    <label className="salmon-pager-jump">
      <span className="salmon-pager-jump-label">{label}</span>
      {input}
    </label>
  );
  if (goButton == null || goButton === false) return field;
  // Pressing the button blurs the field first, which commits; `commit` then finds no draft.
  return (
    <span className="salmon-pager-jump-group">
      {field}
      <button type="button" className="salmon-pager-button" data-part="go" aria-label={label} title={buttonTitle} aria-disabled={disabled || undefined} onClick={commit}>
        {goButton === true ? <span className="salmon-pager-icon" aria-hidden="true" /> : goButton}
      </button>
    </span>
  );
}

/** variant="outline": the current page button's colors (inline, so the stylesheet stays within its budget). */
const OUTLINE: CSSProperties = { color: 'var(--salmon-color-primary-text)', borderColor: 'currentColor', background: 'var(--salmon-color-primary-subtle)' };

/** The standalone pager. `ref` is the `<nav>` element. */
export function Pager(props: PagerProps): ReactNode {
  const {
    page: pageProp,
    defaultPage = 1,
    onBeforePageChange,
    onPageChange,
    pageSize: pageSizeProp,
    defaultPageSize = DEFAULT_PAGE_SIZE,
    onBeforePageSizeChange,
    onPageSizeChange,
    pageSizeOptions,
    pageSizeThreshold,
    pageJump,
    buttonCount = DEFAULT_BUTTON_COUNT,
    totalCount,
    hasNextPage = false,
    showInfo = true,
    renderInfo,
    renderPager,
    renderPageSize,
    localeText: ownText,
    locale: ownLocale,
    icons,
    size: ownSize,
    variant,
    align,
    disabled: ownDisabled,
    hideOnSinglePage,
    simple,
    renderItem,
    buttonTitles = true,
    children,
    className,
    style,
    onKeyDown,
    ref,
    ...rest
  } = props;
  const size = useSize(ownSize);
  const disabled = useDisabled(ownDisabled);
  const [rawPage, setPage] = useControllableState<number, [PagerPageChangeEvent | undefined]>(pageProp, defaultPage, onPageChange && ((_, event) => onPageChange(event!)), DEV ? 'Pager page' : undefined);
  const [rawSize, setSize] = useControllableState<number, [PagerPageSizeChangeEvent | undefined]>(pageSizeProp, defaultPageSize, onPageSizeChange && ((_, event) => onPageSizeChange(event!)), DEV ? 'Pager pageSize' : undefined);
  const localeText = useLocaleText('pager', ownText);
  const locale = useLocale(ownLocale);
  const buttonsRef = useRef<HTMLDivElement | null>(null);
  // Page whose button takes focus after a keyboard change; 0 = none. A ref, never state.
  const focusPage = useRef(0);

  const pageSize = isCount(rawSize) ? rawSize : DEFAULT_PAGE_SIZE;
  const total = isCount(totalCount, 0) ? totalCount : null;
  const pageCount = total === null ? null : pageCountOf(total, pageSize);
  // The rendered page is clamped; with an unknown total any page is accepted.
  const page = clampPage(rawPage, pageCount ?? rawPage);
  const reachable = pageCount ?? page + (hasNextPage ? 1 : 0);

  useLayoutEffect(() => {
    if (focusPage.current !== page) return;
    focusPage.current = 0;
    buttonsRef.current?.querySelector<HTMLElement>('[aria-current="page"]')?.focus({ preventScroll: true });
  });

  const text = (key: keyof PagerLocaleText, params?: Record<string, string | number>): string => formatPagerText(localeText?.[key] ?? PAGER_DEFAULT_LOCALE_TEXT[key], params, locale);

  // `focus`: a keyboard change moves focus to the new current page button (not from the page field).
  // False when the change was refused (disabled or cancelled), so a link does not navigate.
  // `defer` (links): React would otherwise re-render during the click and change the `href` before it is followed.
  const goToPage = (target: number, source: PagerSource, focus = source === 'keyboard', defer = false): boolean => {
    if (disabled && source !== 'api') return false;
    const next = clampPage(target, reachable);
    focusPage.current = 0;
    if (next === page) return true;
    const fields = { page: next, previousPage: page, source, reason: 'navigate' as const };
    if (vetoed(onBeforePageChange, fields)) return false;
    if (focus) focusPage.current = next;
    const commit = (): void => setPage(next, onPageChange && Object.freeze(fields));
    if (defer) setTimeout(commit);
    else commit();
    return true;
  };

  const setPageSize = (value: number | 'all', source: PagerSource): void => {
    if (disabled && source !== 'api') return;
    const next = value === 'all' ? Math.max(1, total ?? pageSize) : value;
    if (!isCount(next) || next === pageSize) return;
    const nextPage = resizedPage(page, pageSize, next, total);
    const fields = { pageSize: next, previousPageSize: pageSize, page: nextPage, previousPage: page, source };
    if (vetoed(onBeforePageSizeChange, fields)) return;
    setSize(next, onPageSizeChange && Object.freeze(fields));
    if (nextPage !== page) setPage(nextPage, onPageChange && Object.freeze({ page: nextPage, previousPage: page, source, reason: 'pageSize' as const }));
  };

  const context: PagerRenderContext = {
    page,
    pageSize,
    pageCount,
    totalCount: total,
    range: total === null ? null : total === 0 ? [0, 0] : [(page - 1) * pageSize + 1, Math.min(total, page * pageSize)],
    hasNextPage: pageCount === null ? hasNextPage : page < pageCount,
    goToPage: (p) => goToPage(p, 'api'),
    setPageSize: (n) => setPageSize(n, 'api'),
  };

  // Capture phase: a router link's own click handler then sees `defaultPrevented`.
  const onButtonsClick = (event: MouseEvent<HTMLDivElement>): void => {
    const target = event.target as Element;
    const item = target.closest<HTMLElement>('[data-page]');
    if (!item) return;
    const link = target.closest('a');
    if (item.getAttribute('aria-disabled') === 'true') {
      if (link) event.preventDefault();
      return;
    }
    // A modified or non-primary click on a link is the browser's (new tab, download).
    if (link && (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    const source = pressSource(event);
    if (!goToPage(Number(item.dataset['page']), source, source === 'keyboard', link !== null) && link) event.preventDefault();
  };

  const onNavKeyDown = (event: KeyboardEvent<HTMLElement>): void => {
    onKeyDown?.(event);
    // The `simple` page field sits between the buttons and keeps its own keys.
    if (event.defaultPrevented || disabled || !buttonsRef.current?.contains(event.target as Node) || (event.target as Element).tagName === 'INPUT') return;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const command = pagerKeyCommand(event.key, event, rtl);
    if (!command) return;
    const target = command === 'first' ? 1 : command === 'previous' ? page - 1 : command === 'next' ? page + 1 : pageCount;
    if (target === null) return;
    event.preventDefault();
    goToPage(target, 'keyboard');
  };

  // Every page button: the built-in <button>, or what `renderItem` returns for its props.
  const item = (type: PagerItemContext['type'], part: PagerItemProps['data-part'], target: number, label: string, off: boolean, children: ReactNode, title?: string, current = false, itemStyle?: CSSProperties): ReactNode => {
    const itemProps: PagerItemProps = {
      className: 'salmon-pager-button',
      'data-part': part,
      'data-page': target,
      'aria-label': label,
      title,
      'aria-current': current ? 'page' : undefined,
      'aria-disabled': off || undefined,
      style: itemStyle,
      children,
    };
    const key = type === 'page' ? target : part;
    const defaultItem = <button key={key} type="button" {...itemProps} />;
    return renderItem ? <Fragment key={key}>{renderItem({ type, page: target, current, disabled: off, label, props: itemProps, defaultItem })}</Fragment> : defaultItem;
  };
  // One shape for the edge buttons (an icon slot) and the `…` set buttons (`mark`).
  const edge = (type: ButtonPart | 'previousSet' | 'nextSet', part: ButtonPart | 'previous-set' | 'next-set', target: number, label: string, off = false, mark?: string): ReactNode =>
    item(
      type,
      part,
      target,
      label,
      disabled || off,
      <span className={mark ? undefined : 'salmon-pager-icon'} aria-hidden="true">
        {mark ?? icons?.[part as ButtonPart]}
      </span>,
      buttonTitles ? label : undefined,
    );

  const previous = edge('previous', 'previous', Math.max(1, page - 1), text('previousPage'), page <= 1);
  const next = edge('next', 'next', Math.min(reachable, page + 1), text('nextPage'), page >= reachable);
  let buttons: ReactNode;
  if (simple) {
    const readOnly = typeof simple === 'object' && simple.readOnly === true;
    buttons = (
      <>
        {previous}
        <span className="salmon-pager-simple">
          {readOnly ? <span>{formatPagerText('{page}', { page }, locale)}</span> : <PageJump bare page={page} label={text('goToPage')} disabled={disabled} onCommit={(n) => goToPage(n, 'keyboard', false)} />}
          {pageCount === null ? null : <span>{formatPagerText('/ {pageCount}', { pageCount }, locale)}</span>}
        </span>
        {next}
      </>
    );
  } else {
    const { start, end } = pageSet(page, reachable, buttonCount);
    const pageLabel = text('pageLabel');
    const numbers: ReactNode[] = [];
    for (let n = start; n <= end; n++) {
      numbers.push(
        item(
          'page',
          'number',
          n,
          text('pageButton', { page: n }),
          disabled,
          <>
            {pageLabel ? <span className="salmon-pager-page-label">{`${pageLabel} `}</span> : null}
            {n}
          </>,
          undefined,
          n === page,
          n === page && variant === 'outline' && !disabled ? OUTLINE : undefined,
        ),
      );
    }
    buttons = (
      <>
        {edge('first', 'first', 1, text('firstPage'), page <= 1)}
        {previous}
        {start > 1 ? edge('previousSet', 'previous-set', start - 1, text('previousPages'), false, '…') : null}
        {numbers}
        {end < reachable ? edge('nextSet', 'next-set', end + 1, text('nextPages'), false, '…') : null}
        {next}
        {pageCount !== null ? edge('last', 'last', pageCount, text('lastPage'), page >= pageCount) : null}
      </>
    );
  }

  // The automatic control needs a known total and a change that can take effect.
  const auto = pageSizeOptions === undefined;
  const sizes = pageSizeOptionsOf(auto ? !simple && total !== null && (pageSizeProp === undefined || onPageSizeChange !== undefined) : pageSizeOptions, total !== null);
  const threshold = pageSizeThreshold ?? (auto ? 50 : undefined);
  let sizeControl: ReactNode = null;
  if (sizes.length && (threshold === undefined || total === null || total > threshold)) {
    const value: number | 'all' = sizes.includes(pageSize) ? pageSize : sizes.includes('all') && total !== null && pageSize >= total ? 'all' : pageSize;
    const options: PagerPageSizeOption[] = sizes.map((v) => ({ value: v, label: v === 'all' ? text('allItems') : String(v) }));
    if (!sizes.includes(value)) options.push({ value, label: String(value) });
    const label = text('pageSize');
    sizeControl = renderPageSize ? (
      <div className="salmon-pager-size">{renderPageSize({ value, options, label, disabled, setPageSize: (n) => setPageSize(n, 'pointer') })}</div>
    ) : (
      <label className="salmon-pager-size">
        <select className="salmon-pager-size-select" disabled={disabled} value={String(value)} onChange={(e) => setPageSize(e.target.value === 'all' ? 'all' : Number(e.target.value), 'pointer')}>
          {options.map((o) => (
            <option key={String(o.value)} value={String(o.value)}>
              {o.label}
            </option>
          ))}
        </select>
        <span className="salmon-pager-icon" aria-hidden="true" />
        <span className="salmon-pager-size-label">{label}</span>
      </label>
    );
  }

  const info = showInfo && (!simple || renderInfo) ? (
    <div className="salmon-pager-info">
      {renderInfo ? (
        renderInfo(context)
      ) : pageCount === null ? (
        <span className="salmon-pager-pages">{text('pagerInfoUnknown', { page })}</span>
      ) : (
        <>
          <span className="salmon-pager-pages">{text('pagerInfo', { page, pageCount })}</span> <span className="salmon-pager-items">{text('pagerItems', { count: total! })}</span>
        </>
      )}
    </div>
  ) : null;

  const content = (
    <>
      <div className="salmon-pager-buttons" ref={buttonsRef} onClickCapture={onButtonsClick}>
        {buttons}
      </div>
      {sizeControl}
      {pageJump && !simple ? (
        <PageJump
          page={page}
          label={text('goToPage')}
          disabled={disabled}
          goButton={typeof pageJump === 'object' ? pageJump.goButton : undefined}
          buttonTitle={buttonTitles ? text('goToPage') : undefined}
          onCommit={(n) => goToPage(n, 'keyboard', false)}
        />
      ) : null}
      {info}
      {children != null ? <div className="salmon-pager-message">{children}</div> : null}
    </>
  );

  // After every hook.
  if (hideOnSinglePage && pageCount !== null && pageCount <= 1) return null;

  const metrics = size === 'sm' ? SIZE_SM : size === 'lg' ? SIZE_LG : undefined;

  return (
    <nav
      aria-label={text('label')}
      {...rest}
      ref={ref}
      className={className ? `salmon-pager ${className}` : 'salmon-pager'}
      style={metrics ? ({ ...metrics, ...style } as CSSProperties) : style}
      data-page={page}
      data-page-count={pageCount ?? undefined}
      data-template={renderPager ? '' : undefined}
      data-size={metrics ? size : undefined}
      data-variant={variant === 'outline' ? variant : undefined}
      data-align={align}
      data-disabled={disabled ? '' : undefined}
      onKeyDown={onNavKeyDown}
    >
      {renderPager ? renderPager({ ...context, defaultPager: content }) : content}
    </nav>
  );
}
