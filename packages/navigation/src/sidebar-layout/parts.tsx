'use client';

import { use, useLayoutEffect, useRef, type ButtonHTMLAttributes, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { SidebarContext, useLazy, type SidebarContextValue, type SidebarSource } from './SidebarLayout.js';

function useSidebar(part: string): SidebarContextValue {
  const ctx = use(SidebarContext);
  if (!ctx) throw new Error(`[salmonui] ${part} must be rendered inside a SidebarLayout.`);
  return ctx;
}

const cls = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/** Props `render` receives; spread all of them onto the returned element. */
export type SidebarRenderProps = HTMLAttributes<HTMLElement> & {
  ref?: Ref<never> | undefined;
  [dataAttribute: `data-${string}`]: string | number | undefined;
};

export interface SidebarPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'id'> {
  children?: ReactNode;
  /** Renders `<nav>` (navigation landmark) instead of `<aside>` (complementary). */
  navigation?: boolean | undefined;
  ref?: Ref<HTMLElement> | undefined;
  /** A block that stays at the bottom of the panel while its content scrolls. */
  footer?: ReactNode;
  /**
   * A full-width rail toggle at the bottom of the panel, below `footer`. `true` draws a chevron;
   * a node replaces it. Not shown in the overlay presentation. Default false.
   */
  trigger?: boolean | ReactNode;
  /**
   * A floating button at the panel's edge that opens a panel of zero width (closed, or collapsed
   * with `railSize={0}`). `true` draws a chevron; a node replaces it. Default false.
   */
  zeroWidthTrigger?: boolean | ReactNode;
}

const given = (node: ReactNode): boolean => node !== undefined && node !== null && node !== false;

/** Points toward the inline end (`forward`) or start; RTL mirrors it in CSS. */
const chevron = (forward: boolean): ReactElement => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={forward ? 'M6 3.5 10.5 8 6 12.5' : 'M10 3.5 5.5 8l4.5 4.5'} />
  </svg>
);

// Keyboard-synthesized clicks have detail 0 (internal/press.ts `pressSource`).
const sourceOf = (event: MouseEvent<HTMLElement>): SidebarSource =>
  event.detail === 0 ? 'keyboard' : (event.nativeEvent as PointerEvent).pointerType === 'touch' ? 'touch' : 'pointer';

/**
 * The panel: `<aside>` or `<nav>` with an accessible name (`aria-label` defaults to `localeText.panel`),
 * painted by the theme's `sidebar` surface (`data-salmon-surface="sidebar"`, overridable).
 */
export function SidebarPanel(props: SidebarPanelProps): ReactElement {
  const { children, navigation = false, ref, className, footer, trigger, zeroWidthTrigger, ...rest } = props;
  const ctx = useSidebar('SidebarPanel');
  const setRef = useMergedRef(ref, ctx.panelRef);
  const overlay = ctx.presentation === 'overlay';
  const Overlay = useLazy(overlay, () => import('./overlay.js'))?.SidebarOverlay;
  const Tag = navigation ? 'nav' : 'aside';
  const named = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  const floating = given(zeroWidthTrigger);
  const railGone = ctx.zeroRail && ctx.collapsed && ctx.presentation === 'push';
  // With a floating trigger a zero-width rail is hidden like a closed panel.
  const gone = floating && railGone;
  // Kept in the overlay presentation (behind the modal drawer), so focus can return to it.
  const showFloating = floating && ctx.presentation !== undefined && (ctx.presentation === 'overlay' || !ctx.open || railGone);
  // The floating button leaves when its panel opens: focus moves into the panel.
  const refocus = useRef(false);
  useLayoutEffect(() => {
    if (!refocus.current || showFloating) return;
    refocus.current = false;
    const el = ctx.panelRef.current;
    const doc = el?.ownerDocument;
    if (doc && (doc.activeElement === null || doc.activeElement === doc.body)) {
      el?.querySelector<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')?.focus({ preventScroll: true });
    }
  });
  const toggle = given(trigger) && !overlay;
  const panel = (
    <Tag
      aria-label={named ? undefined : ctx.text.panel}
      // The theme's sidebar surface; matches no rule without one.
      data-salmon-surface="sidebar"
      {...rest}
      id={ctx.panelId}
      ref={setRef}
      className={cls('salmon-sidebar-panel', className)}
      data-layout={ctx.id}
      data-side={ctx.side}
      data-presentation={ctx.presentation}
      data-state={ctx.open ? 'open' : 'closed'}
      data-collapsed={ctx.collapsed && !overlay ? '' : undefined}
      data-zero={gone ? '' : undefined}
      inert={!ctx.open || gone || undefined}
    >
      {children}
      {given(footer) || toggle ? (
        <div className="salmon-sidebar-panel__footer">
          {footer}
          {toggle ? (
            <SidebarTrigger
              action="collapse"
              className="salmon-sidebar-panel__trigger"
              icon={trigger === true ? chevron((ctx.side === 'start') === ctx.collapsed) : trigger}
            />
          ) : null}
        </div>
      ) : null}
    </Tag>
  );
  // The overlay presentation is a lazily loaded module (`./overlay.js`), the seam
  // where the Layout category's Drawer plugs in; push-only pages never load it.
  const presented =
    !overlay || !Overlay ? (
      panel
    ) : (
      <Overlay
        open={ctx.open}
        side={ctx.side}
        panel={panel}
        panelRef={ctx.panelRef}
        panelId={ctx.panelId}
        onDismiss={(reason, source) => ctx.requestOpen(false, reason, source)}
      />
    );
  if (!floating) return presented;
  // Outside the panel element (inert at zero width) and outside the dialog.
  return (
    <>
      {presented}
      {showFloating ? (
        <SidebarTrigger
          action={ctx.open && !overlay ? 'collapse' : 'open'}
          aria-label={ctx.text.toggle}
          className="salmon-sidebar-zero-trigger"
          data-side={ctx.side}
          icon={zeroWidthTrigger === true ? chevron(ctx.side === 'start') : zeroWidthTrigger}
          onClick={(event) => {
            // The drawer moves focus itself, and the button stays behind it.
            if (overlay) return;
            if (!ctx.open) {
              // Handled here: a refused opening leaves the rail and the focus alone.
              event.preventDefault();
              const source = sourceOf(event);
              if (!ctx.requestOpen(true, 'trigger', source)) return;
              // Opening a closed panel whose rail is 0 also expands it.
              if (railGone) ctx.requestCollapsed(false, source);
            }
            refocus.current = true;
          }}
        />
      ) : null}
    </>
  );
}

export interface SidebarHeaderProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  /**
   * Gives the header the App Bar look (the `.salmon-app-bar` recipe: surface color, block-end
   * border, inline padding, 48px minimum height); its rules ship in
   * `@salmonui/navigation/toolbar/styles.css`. `data-tone` and `data-salmon-surface` work as on the
   * recipe.
   */
  appBar?: boolean | undefined;
  ref?: Ref<HTMLElement> | undefined;
}

/**
 * A top bar (`<header>`) across the whole layout, above the panel and the main area. Without
 * `appBar` it adds no look of its own; with it, it is an app bar around a Toolbar.
 */
export function SidebarHeader(props: SidebarHeaderProps): ReactElement {
  const { appBar, className, ...rest } = props;
  useSidebar('SidebarHeader');
  return <header {...rest} className={cls(appBar ? 'salmon-sidebar-header salmon-app-bar' : 'salmon-sidebar-header', className)} />;
}

export interface SidebarFooterProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  ref?: Ref<HTMLElement> | undefined;
}

/** A bottom bar (`<footer>`) across the whole layout, below the panel and the main area. */
export function SidebarFooter(props: SidebarFooterProps): ReactElement {
  const { className, ...rest } = props;
  useSidebar('SidebarFooter');
  return <footer {...rest} className={cls('salmon-sidebar-footer', className)} />;
}

export interface SidebarMainProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement> | undefined;
  /** Renders another element (`<main>`) with the computed props. */
  render?: ((props: SidebarRenderProps) => ReactElement) | undefined;
}

/** The content beside the panel; its inline size follows the panel track. */
export function SidebarMain(props: SidebarMainProps): ReactElement {
  const { render, className, ...rest } = props;
  const ctx = useSidebar('SidebarMain');
  const own = { ...rest, className: cls('salmon-sidebar-main', className), 'data-side': ctx.side };
  return render ? render(own as SidebarRenderProps) : <div {...own} />;
}

export interface SidebarTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children?: ReactNode;
  /** `'open'` (default) toggles the panel; `'collapse'` toggles the icon rail. */
  action?: 'open' | 'collapse' | undefined;
  /** Replaces the built-in icon (decorative). */
  icon?: ReactNode;
  ref?: Ref<HTMLButtonElement> | undefined;
  /** Renders another element with the computed props (ARIA and handlers included). */
  render?: ((props: SidebarRenderProps) => ReactElement) | undefined;
}

const MENU_ICON = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
  </svg>
);

/** The rail toggle's icon: a panel with a narrow column, so it differs from the menu icon beside it. */
const RAIL_ICON = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M2.5 3h11v10h-11zM6.5 3v10" />
  </svg>
);

/** A button that toggles the panel (or its rail) with `aria-expanded` and `aria-controls`. */
export function SidebarTrigger(props: SidebarTriggerProps): ReactElement {
  const { children, action = 'open', icon, render, onClick, className, ...rest } = props;
  const ctx = useSidebar('SidebarTrigger');
  const expanded = action === 'open' ? ctx.open : ctx.open && !ctx.collapsed;
  const named = children != null || rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const source = sourceOf(event);
    if (action === 'open') ctx.requestOpen(!ctx.open, 'trigger', source);
    else ctx.requestCollapsed(!ctx.collapsed, source);
  };
  const own = {
    type: 'button' as const,
    'aria-label': named ? undefined : action === 'open' ? ctx.text.toggle : ctx.text.collapse,
    ...rest,
    className: cls('salmon-sidebar-trigger', className),
    'aria-expanded': expanded,
    'aria-controls': ctx.panelId,
    'data-action': action,
    'data-state': expanded ? 'open' : 'closed',
    onClick: handleClick,
    children: (
      <>
        <span className="salmon-sidebar-trigger__icon" aria-hidden="true">
          {icon ?? (action === 'open' ? MENU_ICON : RAIL_ICON)}
        </span>
        {children}
      </>
    ),
  };
  if (render) {
    const { type: _type, ...renderProps } = own;
    return render(renderProps as SidebarRenderProps);
  }
  return <button {...own} />;
}
