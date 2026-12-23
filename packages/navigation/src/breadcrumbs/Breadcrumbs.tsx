'use client';

// Breadcrumbs (APG Breadcrumb): a `<nav>`
// landmark with an `<ol>`, the current item `aria-current="page"`.
// Collapse is structural with `maxItems` (server and client render the same
// `hidden` attributes) or measured without it (`overflow="menu"`): the
// server renders every item, and after mount the shared measurer
// (internal/overflow.ts, a lazy chunk) only toggles `hidden` on items and
// on the ellipsis. The ellipsis of `overflow="menu"` is a Buttons
// `MenuButton` loaded with the Menu family on first activation
// (./ellipsis-menu.tsx); until then a same-looking native button stands in.
// An item with a `menu` does the same with ./item-menu.tsx.

import {
  Children,
  createContext,
  Fragment,
  isValidElement,
  use,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ComponentType,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { useDisabled } from '@salmonui/core/internal/config';
import { LocaleContext } from '@salmonui/core/internal/locale';
import type { PressSource } from '@salmonui/core/internal/press';
import type { BreadcrumbsMenuProps } from './ellipsis-menu.js';
import type { BreadcrumbsItemMenuProps } from './item-menu.js';
import { fillParams, resolvePaths, type BreadcrumbParams } from './path.js';

export type BreadcrumbsOverflow = 'menu' | 'expand' | 'wrap' | 'scroll' | 'none';

export interface BreadcrumbsLocaleText {
  /** Accessible name of the `<nav>` landmark. */
  readonly label: string;
  /** Accessible name of the ellipsis button. */
  readonly ellipsis: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly breadcrumbs?: Partial<BreadcrumbsLocaleText> | undefined;
  }
}

export const BREADCRUMBS_DEFAULT_LOCALE_TEXT: BreadcrumbsLocaleText = Object.freeze({
  label: 'Breadcrumb',
  ellipsis: 'Show hidden breadcrumbs',
});

/** `onItemClick` event. `preventDefault()` cancels the link's navigation. */
export interface BreadcrumbsItemClickEvent {
  /** Position of the item among the `BreadcrumbItem` children. */
  readonly index: number;
  /** The clicked item's props. */
  readonly item: BreadcrumbItemProps;
  readonly href: string | undefined;
  readonly source: PressSource;
  /** The item was chosen in the ellipsis menu. */
  readonly menu: boolean;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/**
 * Props a `BreadcrumbItem` `render` function receives: spread them all onto the returned element.
 */
export type BreadcrumbItemRenderProps = AnchorHTMLAttributes<HTMLElement> & {
  ref?: Ref<never> | undefined;
  [dataAttribute: `data-${string}`]: string | number | undefined;
};

/** One entry of a `BreadcrumbItem` `menu`. */
export interface BreadcrumbMenuItem {
  /** Stable key, reported in `onMenuItemClick`. */
  readonly id: string;
  readonly label: ReactNode;
  /** Renders the entry as a link. */
  readonly href?: string | undefined;
  readonly target?: string | undefined;
  readonly rel?: string | undefined;
  /** Decorative icon before the label (`aria-hidden`). */
  readonly icon?: ReactNode;
  readonly disabled?: boolean | undefined;
  readonly onClick?: ((event: MouseEvent<HTMLElement>) => void) | undefined;
}

/** `onMenuItemClick` event. `preventDefault()` cancels the entry's navigation. */
export interface BreadcrumbMenuItemClickEvent {
  readonly id: string;
  readonly item: BreadcrumbMenuItem;
  readonly source: PressSource;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

export interface BreadcrumbItemProps {
  /** The item's label. */
  readonly children?: ReactNode;
  /** Link target. Without `href` the item renders as text. */
  readonly href?: string | undefined;
  readonly target?: string | undefined;
  readonly rel?: string | undefined;
  /** Decorative icon before the label (`aria-hidden`). */
  readonly icon?: ReactNode;
  /** Not interactive: text with `aria-disabled="true"`. */
  readonly disabled?: boolean | undefined;
  /** The current page (`aria-current="page"`). Default: the last item. */
  readonly current?: boolean | undefined;
  /**
   * Renders another element for the link (a router link): `render={(props) => <Link {...props} to="/x" />}`.
   * Wins over `renderItem`, for the text of the current page too.
   */
  readonly render?: ((props: BreadcrumbItemRenderProps) => ReactElement) | undefined;
  readonly onClick?: ((event: MouseEvent<HTMLElement>) => void) | undefined;
  /** On the `<li>`. */
  readonly className?: string | undefined;
  /** On the `<li>`. */
  readonly style?: CSSProperties | undefined;
  /** On the `<li>`. */
  readonly id?: string | undefined;
  readonly title?: string | undefined;
  /** Separator after this item. Default the `separator` of `Breadcrumbs`. */
  readonly separator?: ReactNode;
  /**
   * A menu on this item. Without `href` the whole label is the menu button;
   * with `href` a separate arrow button follows the label.
   */
  readonly menu?: readonly BreadcrumbMenuItem[] | undefined;
  /** An entry of `menu` was chosen. */
  readonly onMenuItemClick?: ((event: BreadcrumbMenuItemClickEvent) => void) | undefined;
}

/** One entry of `items`: the `BreadcrumbItem` props, with `label` for the children. */
export type BreadcrumbData = Omit<BreadcrumbItemProps, 'children'> & {
  /** Default the index. */
  readonly key?: string | number | undefined;
  readonly label?: ReactNode;
  /** Route path, appended to the paths of the items before it; used as `href` when there is none. `:key` comes from `params`. */
  readonly path?: string | undefined;
};

/** What `renderItem` receives. */
export interface BreadcrumbRenderContext {
  /** The `items` entry, or the props of the `BreadcrumbItem` child. */
  readonly item: BreadcrumbData | BreadcrumbItemProps;
  readonly index: number;
  readonly href: string | undefined;
  /** The path segments up to this item (`items` with `path`; empty with JSX children). */
  readonly paths: readonly string[];
  readonly params: Readonly<Record<string, string | number>>;
  readonly current: boolean;
  /** Spread them all onto the returned element. */
  readonly props: BreadcrumbItemRenderProps;
}

export interface BreadcrumbsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** `BreadcrumbItem` elements (fragments and arrays are flattened). */
  readonly children?: ReactNode;
  /** Data form of the trail; wins over `children`. */
  readonly items?: readonly BreadcrumbData[] | undefined;
  /** Values of the `:key` parts in the `path` and string `label` of `items`. */
  readonly params?: Readonly<Record<string, string | number>> | undefined;
  /** Renders every label element (link or text), also in the ellipsis menu. An item's own `render` wins. */
  readonly renderItem?: ((context: BreadcrumbRenderContext) => ReactElement) | undefined;
  /** Default `'menu'`. */
  readonly overflow?: BreadcrumbsOverflow | undefined;
  /** `'menu'` / `'expand'`: keep the first item and the last `maxItems - 1` items; the rest collapse behind the ellipsis. */
  readonly maxItems?: number | undefined;
  /** Separator between items. Default a CSS chevron (mirrored in RTL). */
  readonly separator?: ReactNode;
  /** The current item renders as a link (when it has `href`) instead of text. */
  readonly currentNavigable?: boolean | undefined;
  /** Disables every item and the ellipsis. */
  readonly disabled?: boolean | undefined;
  /** A link item was activated (in the list or the ellipsis menu); `preventDefault()` cancels navigation. */
  readonly onItemClick?: ((event: BreadcrumbsItemClickEvent) => void) | undefined;
  readonly localeText?: Partial<BreadcrumbsLocaleText> | undefined;
  /** The `<nav>`. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

interface ItemContextValue {
  readonly index: number;
  readonly current: boolean;
  readonly hidden: boolean;
  readonly measured: boolean;
  /** The separator before this item. */
  readonly separator: ReactNode;
  /** `renderItem` bound to this item. */
  readonly custom: BreadcrumbItemProps['render'];
  readonly disabled: boolean;
  readonly currentNavigable: boolean;
  readonly onItemClick: BreadcrumbsProps['onItemClick'];
}

const ItemContext = createContext<ItemContextValue | null>(null);

// internal/dev.ts `DEV`, inlined: a module shared with the lazy Menu family becomes its own initial chunk.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
const freeze = <T extends object>(o: T): T => (process.env.NODE_ENV !== 'production' ? Object.freeze(o) : o);
const cx = (a: string, b: string | undefined): string => (b ? `${a} ${b}` : a);
const flag = (on: boolean): '' | undefined => (on ? '' : undefined);
const NONE: ReadonlySet<number> = new Set();
const NO_PARAMS: BreadcrumbParams = {};
// internal/press.ts `pressSource`, inlined for the same reason.
const sourceOf = (event: MouseEvent<HTMLElement>): PressSource => (event.detail === 0 ? 'keyboard' : (event.nativeEvent as PointerEvent).pointerType === 'touch' ? 'touch' : 'pointer');

/** A decorative part (`aria-hidden`); nothing without content. */
const decor = (name: string, content: ReactNode): ReactNode =>
  content != null ? (
    <span className={`salmon-breadcrumbs-${name}`} aria-hidden="true">
      {content}
    </span>
  ) : null;

// The ellipsis glyph; the button's name comes from `aria-label`.
const DOTS = '\u2026';

const CHEVRON = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M4 6l4 4 4-4" />
  </svg>
);

/** A menu button until its lazy chunk mounts the real `MenuButton` (same markup). */
const standIn = (attributes: ButtonHTMLAttributes<HTMLButtonElement>, load: () => void, activate: () => void, content: ReactNode): ReactElement => (
  <button
    type="button"
    aria-haspopup="menu"
    aria-expanded="false"
    {...attributes}
    onPointerEnter={load}
    onFocus={load}
    onClick={activate}
    onKeyDown={(event: KeyboardEvent<HTMLButtonElement>) => {
      if (/^Arrow(Down|Up)$/.test(event.key)) {
        event.preventDefault();
        activate();
      }
    }}
  >
    {content}
  </button>
);

const loadItemMenu = () => import('./item-menu.js');

function ItemMenu(props: BreadcrumbsItemMenuProps): ReactElement {
  const [Loaded, setLoaded] = useState<ComponentType<BreadcrumbsItemMenuProps> | null>(null);
  if (Loaded) return <Loaded {...props} />;
  const { className, iconOnly, icon, label, ...attributes } = props.trigger;
  return standIn(
    { ...attributes, className: `salmon-button salmon-menu-button ${className}` },
    () => void loadItemMenu(),
    () => void loadItemMenu().then((m) => setLoaded(() => m.default)),
    <>
      {icon != null ? (
        <span className="salmon-button__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {label != null ? <span className="salmon-button__label">{label}</span> : null}
      <span className="salmon-button__icon" aria-hidden="true">
        <span className="salmon-menu-button-indicator">{props.chevron}</span>
      </span>
    </>,
  );
}

function flatten(children: ReactNode, out: ReactElement<BreadcrumbItemProps>[]): ReactElement<BreadcrumbItemProps>[] {
  for (const child of Children.toArray(children)) {
    if (!isValidElement<{ children?: ReactNode }>(child)) continue;
    if (child.type === Fragment) flatten(child.props.children, out);
    else out.push(child as ReactElement<BreadcrumbItemProps>);
  }
  return out;
}

/** Fires `onItemClick`; returns true when it was prevented. */
function fire(handler: BreadcrumbsProps['onItemClick'], index: number, item: BreadcrumbItemProps, source: PressSource, menu: boolean): boolean {
  let prevented = false;
  handler?.(
    freeze({
      index,
      item,
      href: item.href,
      source,
      menu,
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

/**
 * APG Breadcrumb trail. Styling hooks: `.salmon-breadcrumbs` with
 * `data-overflow`, `data-disabled`, `data-separator`; `.salmon-breadcrumbs-list`,
 * `.salmon-breadcrumbs-item` (`data-current`, `data-disabled`,
 * `data-separator`), `.salmon-breadcrumbs-link`, `.salmon-breadcrumbs-text`,
 * `.salmon-breadcrumbs-menu`, `.salmon-breadcrumbs-ellipsis`.
 */
export function Breadcrumbs(props: BreadcrumbsProps): ReactElement {
  const { children, items: data, params, renderItem, overflow = 'menu', maxItems, separator, currentNavigable = false, disabled: ownDisabled, onItemClick, localeText, className, ref, ...rest } = props;
  const disabled = useDisabled(ownDisabled);
  const text = { ...BREADCRUMBS_DEFAULT_LOCALE_TEXT, ...(use(LocaleContext)?.('breadcrumbs', localeText) ?? localeText) };
  const resolved = data ? resolvePaths(data.map((entry) => entry.path), params ?? NO_PARAMS) : null;
  const items = data
    ? data.map((entry, i) => {
        const { key, label, path: _path, href, ...step } = entry;
        return (
          <BreadcrumbItem key={key ?? i} {...step} href={href ?? resolved?.[i]?.href}>
            {typeof label === 'string' ? fillParams(label, params ?? NO_PARAMS) : label}
          </BreadcrumbItem>
        );
      })
    : flatten(children, []);
  const n = items.length;
  let currentIndex = items.findIndex((item) => item.props.current === true);
  // With no items `n - 1` is the same -1.
  if (currentIndex < 0 && items[n - 1]?.props.current !== false) currentIndex = n - 1;

  const collapsible = overflow === 'menu' || overflow === 'expand';
  const structural = collapsible && maxItems !== undefined;
  const measuring = overflow === 'menu' && !structural;
  const [expanded, setExpanded] = useState(false);
  const [measuredHidden, setMeasuredHidden] = useState<ReadonlySet<number>>(NONE);
  const [MenuComponent, setMenuComponent] = useState<ComponentType<BreadcrumbsMenuProps> | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  // Index of the first item revealed by `overflow="expand"`, focused after the commit.
  const focusRevealed = useRef(-1);
  const watcher = useRef<{ readonly measure: () => void; readonly stop: () => void } | null>(null);

  // Structural collapse: the first item and the last `maxItems - 1` stay
  // (only the last one when `maxItems` is below 2); the range is empty when they all fit.
  const tail = Math.floor(maxItems as number) - 1;
  const isHidden = (i: number): boolean => (structural ? !expanded && i >= Math.min(1, tail) && i < n - Math.max(1, tail) : measuring && measuredHidden.has(i));
  const hiddenIndexes = [...items.keys()].filter(isHidden);
  const separatorAfter = (i: number): ReactNode => items[i]?.props.separator ?? separator;
  const custom = (index: number, item: BreadcrumbItemProps): BreadcrumbItemProps['render'] =>
    renderItem &&
    ((own) =>
      renderItem({
        item: data?.[index] ?? item,
        index,
        href: item.href,
        paths: resolved?.[index]?.paths ?? [],
        params: params ?? NO_PARAMS,
        current: index === currentIndex,
        props: own,
      }));

  useLayoutEffect(() => {
    if (!measuring) return;
    const el = listRef.current;
    if (!el) return;
    let live = true;
    void import('../internal/overflow.js').then((m) => {
      if (!live) return;
      watcher.current = m.watchOverflow(el, () => ({}), (hidden) => setMeasuredHidden(new Set(Array.from(hidden, Number))));
    });
    return () => {
      live = false;
      watcher.current?.stop();
      watcher.current = null;
      setMeasuredHidden(NONE);
    };
  }, [measuring]);
  // Children may change sizes: re-measure after each commit (read phase only).
  useLayoutEffect(() => {
    watcher.current?.measure();
    const from = focusRevealed.current;
    if (from >= 0) {
      focusRevealed.current = -1;
      listRef.current?.querySelector<HTMLElement>(`li[data-index="${from}"] :is([href], button)`)?.focus();
    }
  });
  useLayoutEffect(() => {
    if (overflow !== 'scroll') return;
    const list = listRef.current;
    const cur = list?.querySelector<HTMLElement>('[data-current]');
    if (!list || !cur) return;
    // Scrolls the list only (scrollIntoView could scroll the page).
    const a = list.getBoundingClientRect();
    const b = cur.getBoundingClientRect();
    list.scrollLeft += b.right > a.right ? b.right - a.right : Math.min(0, b.left - a.left);
  }, [overflow, currentIndex, n]);

  const loadMenu = () => import('./ellipsis-menu.js');
  const activate = (): void => {
    if (disabled) return;
    void loadMenu().then((m) => setMenuComponent(() => m.default));
  };

  let ellipsis: ReactNode = null;
  if (collapsible) {
    const label = text.ellipsis;
    let control: ReactNode;
    if (overflow === 'expand') {
      control = (
        <button
          type="button"
          className="salmon-breadcrumbs-ellipsis"
          aria-label={label}
          disabled={disabled}
          onClick={() => {
            focusRevealed.current = hiddenIndexes[0] ?? 0;
            setExpanded(true);
          }}
        >
          {DOTS}
        </button>
      );
    } else if (MenuComponent) {
      const entries = hiddenIndexes.map((index) => {
        const item = (items[index] as ReactElement<BreadcrumbItemProps>).props;
        return { index, props: item, render: item.render ?? custom(index, item) };
      });
      control = <MenuComponent label={label} icon={DOTS} disabled={disabled} entries={entries} onPick={(index, item, source) => fire(onItemClick, index, item, source, true)} />;
    } else {
      // Stand-in for the MenuButton until the Menu family loads (same markup).
      control = standIn(
        { className: 'salmon-button salmon-menu-button salmon-breadcrumbs-ellipsis', 'aria-label': label, disabled },
        () => void loadMenu(),
        activate,
        <span className="salmon-button__icon" aria-hidden="true">
          {DOTS}
        </span>,
      );
    }
    ellipsis = (
      <li key="salmon-ellipsis" className="salmon-breadcrumbs-item salmon-breadcrumbs-more" hidden={!hiddenIndexes.length} data-separator={separatorAfter(0) != null ? 'custom' : undefined} data-overflow-trigger={flag(measuring)}>
        {decor('separator', separatorAfter(0))}
        {control}
      </li>
    );
  }

  const rendered: ReactNode[] = items.map((item, i) => {
    const value: ItemContextValue = {
      index: i,
      current: i === currentIndex,
      hidden: isHidden(i),
      measured: measuring,
      separator: i > 0 ? separatorAfter(i - 1) : undefined,
      custom: custom(i, item.props),
      disabled,
      currentNavigable,
      onItemClick,
    };
    return (
      <ItemContext key={item.key ?? i} value={value}>
        {item}
      </ItemContext>
    );
  });
  if (n && ellipsis) rendered.splice(1, 0, ellipsis);

  return (
    <nav
      aria-label={rest['aria-labelledby'] ? undefined : text.label}
      {...rest}
      ref={ref}
      className={cx('salmon-breadcrumbs', className)}
      data-overflow={overflow}
      data-disabled={flag(disabled)}
      data-separator={separator != null ? 'custom' : undefined}
      data-expanded={flag(expanded)}
    >
      <ol ref={listRef} className="salmon-breadcrumbs-list" data-overflow-root={flag(measuring)}>
        {rendered}
      </ol>
    </nav>
  );
}

/**
 * One step of the trail: a link (`href`), or text (no `href`, the current
 * item unless `currentNavigable`, or `disabled`). Must be a child of
 * `Breadcrumbs`.
 */
export function BreadcrumbItem(props: BreadcrumbItemProps): ReactElement {
  const ctx = use(ItemContext);
  if (!ctx) throw new Error('[salmonui] <BreadcrumbItem> must be inside <Breadcrumbs>.');
  const { children, href, target, rel, icon, disabled: itemDisabled, current: _current, render, onClick, className, style, id, title, menu, onMenuItemClick } = props;
  const { index, current, hidden, measured, separator } = ctx;
  const labelId = useId();
  const disabled = ctx.disabled || itemDisabled === true;
  const link = href !== undefined && !disabled && (!current || ctx.currentNavigable);
  const content = (
    <>
      {decor('icon', icon)}
      {children}
    </>
  );
  const own: BreadcrumbItemRenderProps = {
    className: link ? 'salmon-breadcrumbs-link' : 'salmon-breadcrumbs-text',
    title,
    'aria-current': current ? 'page' : undefined,
    'aria-disabled': disabled || undefined,
    children: content,
  };
  if (link) {
    own.href = href;
    own.target = target;
    own.rel = rel;
    own.onClick = (event: MouseEvent<HTMLElement>) => {
      onClick?.(event);
      if (!event.defaultPrevented && fire(ctx.onItemClick, index, props, sourceOf(event), false)) event.preventDefault();
    };
  } else if ((render || ctx.custom) && disabled) {
    own.onClick = (event: MouseEvent<HTMLElement>) => event.preventDefault();
  }
  const hasMenu = menu !== undefined && menu.length > 0;
  // Without a link target the label itself opens the menu.
  const whole = hasMenu && href === undefined;
  const text = typeof children === 'string' || typeof children === 'number' ? String(children) : undefined;
  if (hasMenu && !whole && text === undefined) own.id = labelId;
  // The current page's text ignores `render`, except where `renderItem` would draw it: the item's own wins.
  const replace = render && (link || disabled || ctx.custom) ? render : ctx.custom;
  const inner = whole ? null : replace ? replace(own) : link ? <a {...own} /> : <span {...own} />;
  const control = hasMenu ? (
    <ItemMenu
      trigger={{
        className: whole ? 'salmon-breadcrumbs-menu' : 'salmon-breadcrumbs-menu salmon-breadcrumbs-menu-arrow',
        disabled,
        iconOnly: !whole,
        ...(whole ? { icon, label: children, title, 'aria-current': current ? ('page' as const) : undefined } : text !== undefined ? { 'aria-label': text } : { 'aria-labelledby': labelId }),
      }}
      chevron={CHEVRON}
      entries={menu}
      onMenuItemClick={onMenuItemClick}
    />
  ) : null;
  return (
    <li
      id={id}
      className={cx('salmon-breadcrumbs-item', className)}
      style={style}
      hidden={hidden}
      data-index={index}
      data-current={flag(current)}
      data-disabled={flag(disabled)}
      data-separator={index > 0 && separator != null ? 'custom' : undefined}
      data-overflow-item={measured ? String(index) : undefined}
      data-overflow-mode={measured && (index === 0 || current) ? 'never' : undefined}
      data-overflow-priority={measured ? index : undefined}
    >
      {index > 0 && decor('separator', separator)}
      {inner}
      {control}
    </li>
  );
}
