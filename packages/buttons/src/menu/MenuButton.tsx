'use client';

import { use, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { MenuRootContext } from './context.js';
import { MenuList } from './list.js';
import { useMenuContent, useMenuRootValue } from './Menu.js';
import { Button, renderElement, type ButtonAccessibleName, type ButtonBaseProps, type ButtonRenderProps } from '../button/Button.js';
import { compose } from '../button/context.js';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { pressSource as clickSource } from '@salmonui/core/internal/press';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import type { MenuActionEvent, MenuItemData, MenuOpenChangeEvent, MenuOpenChangeReason, MenuOpenOn, MenuPlacement, MenuSource, MenuSubmenuOpen } from './types.js';

/** Popup parts that accept `classNames` / `styles`. */
export type MenuButtonPart = 'menu';

export interface MenuButtonMenuProps {
  /** Menu entries as JSX (`MenuItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuGroup`, `MenuSeparator`, `Submenu`). Wins over `items`. */
  readonly menu?: ReactNode;
  /** Data form of the menu entries. */
  readonly items?: readonly MenuItemData[];
  /** Content of each `items` entry (default: its `label`). */
  readonly renderItem?: (item: MenuItemData) => ReactNode;
  readonly open?: boolean | undefined;
  /** Applied after hydration (server and client markup stay identical). */
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: MenuOpenChangeEvent) => void;
  /** A chosen item (any level); `event.preventDefault()` keeps the menu open. */
  readonly onAction?: (event: MenuActionEvent) => void;
  /** Default `'bottom-start'`; flips and shifts to stay in the viewport; logical (mirrored in RTL). */
  readonly placement?: MenuPlacement;
  /** Draws an arrow that points at the trigger. Default `false`. */
  readonly arrow?: boolean;
  /** `'hover'` also opens the menu while the mouse rests on the trigger, without moving focus, and closes it when the mouse leaves both. Default `'click'`. */
  readonly openOn?: MenuOpenOn;
  /** Portal target (default: the trigger's `document.body`). */
  readonly container?: Element | null;
  /** Submenus open after a pointer rest of `hoverDelay` ms (default `'hover'`) or on click only. */
  readonly submenuOpen?: MenuSubmenuOpen;
  /** Hover intent of submenus in ms (default 200). */
  readonly hoverDelay?: number;
}

/** `Button` props that a menu trigger keeps (no `render` or press repeat). */
type TriggerButtonProps = Omit<ButtonBaseProps, 'children' | 'ref' | 'render' | 'repeat' | 'onRepeat' | 'iconOnly'>;

export interface MenuButtonBaseProps extends MenuButtonMenuProps, TriggerButtonProps {
  /** Trigger content. */
  readonly children?: ReactNode;
  /** Trailing open indicator (default chevron, rotated while open); `false` hides it. */
  readonly indicator?: ReactNode | false;
  /**
   * Any element as the trigger (an avatar, a link, a card) instead of a
   * `Button`: spread every prop onto it. An element that is neither a button
   * nor a link gets `role="button"`, a tab stop and Enter / Space. The
   * `Button` look (`tone`, `variant`, `indicator`, ...) does not apply.
   */
  readonly renderTrigger?: ((props: ButtonRenderProps) => ReactElement) | undefined;
  readonly classNames?: Partial<Record<MenuButtonPart, string>>;
  readonly styles?: Partial<Record<MenuButtonPart, CSSProperties>>;
  /** The trigger `<button>` (or the element `renderTrigger` returns). */
  readonly ref?: Ref<HTMLButtonElement>;
}

/** An `iconOnly` trigger needs `aria-label` or `aria-labelledby`. */
export type MenuButtonProps = MenuButtonBaseProps & ({ readonly iconOnly?: false | undefined } | ({ readonly iconOnly: true } & ButtonAccessibleName));

export const CHEVRON = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M4 6l4 4 4-4" />
  </svg>
);

/** Hover intent of `openOn: 'hover'`: the rest before opening, and the time to cross the gap to the popup. */
const HOVER_OPEN_MS = 150;
const HOVER_CLOSE_MS = 100;

const preventDefault = (event: MouseEvent): void => event.preventDefault();

function openEvent(reason: MenuOpenChangeReason, source: MenuSource): MenuOpenChangeEvent {
  return Object.freeze({ reason, source });
}

/** Shared by `MenuButton` and `SplitButton`: the open triad, focus return and the popup. */
export function useMenuPopup(props: MenuButtonMenuProps, triggerRef: { current: HTMLElement | null }, component: string) {
  const { open: openProp, defaultOpen, onOpenChange, onAction, placement = 'bottom-start', arrow, openOn, container, menu, items, renderItem, submenuOpen, hoverDelay } = props;
  const [open, setOpen] = useControllableState(openProp, false, onOpenChange, `${component} open`);
  const [edge, setEdge] = useState<'first' | 'last' | null>('first');
  const hover = openOn === 'hover';
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // What had focus when the mouse opened the menu: it gets focus back when the mouse leaves.
  const before = useRef<HTMLElement | null>(null);
  /** Focus to give back once the popup is gone: the trigger (`true`) or an element. */
  const returnFocus = useRef<boolean | HTMLElement>(false);
  const menuId = useId();
  // defaultOpen applies after hydration, before paint.
  const initial = useRef(defaultOpen);
  useLayoutEffect(() => {
    if (initial.current && openProp === undefined) setOpen(true, openEvent('trigger', 'api'));
    initial.current = false;
    // Mount only.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    if (open) returnFocus.current = false;
    else if (returnFocus.current) {
      const to = returnFocus.current === true ? triggerRef.current : returnFocus.current;
      returnFocus.current = false;
      to?.focus({ preventScroll: true });
    }
  }, [open, triggerRef]);
  // Any change of `open` settles a pending hover open or close.
  useEffect(() => () => clearTimeout(timer.current), [open]);
  const show = (source: MenuSource, at: 'first' | 'last' | null): void => {
    before.current = at === null ? ((triggerRef.current?.ownerDocument.activeElement as HTMLElement | null | undefined) ?? null) : null;
    setEdge(at);
    if (!open) setOpen(true, openEvent('trigger', source));
  };
  const close = (reason: MenuOpenChangeReason, source: MenuSource): void => {
    const trigger = triggerRef.current;
    const focused = trigger?.ownerDocument.activeElement;
    if (hover && !focused?.closest('[role="menu"]') && focused !== trigger?.ownerDocument.body) {
      // Opened on hover and never entered: focus stays where it is.
    } else if (reason === 'leave') returnFocus.current = before.current ?? true;
    else if (reason === 'tab') trigger?.focus({ preventScroll: true });
    else if (reason !== 'outside') returnFocus.current = true;
    // Outside press: give focus back only when it would otherwise be lost.
    else if (!focused || focused === trigger?.ownerDocument.body || focused.closest('[role="menu"]')) returnFocus.current = true;
    setOpen(false, openEvent(reason, source));
  };
  const root = useMenuRootValue({ onAction, close, popup: true, container, submenuOpen, hoverDelay });
  const content = useMenuContent(menu, items, renderItem, component);
  const popup = useMemo(() => ({ anchorRef: triggerRef as { current: HTMLElement | null }, side: 'block' as const, placement, arrow, matchWidth: true, onOutside: () => root.close('outside', 'pointer'), onEscape: hover ? () => root.close('escape', 'keyboard') : undefined }), [triggerRef, placement, arrow, hover, root]);
  const onTriggerKeyDown = (event: KeyboardEvent<HTMLElement>): void => {
    if (event.key === 'ArrowDown') show('keyboard', 'first');
    else if (event.key === 'ArrowUp') {
      if (event.altKey) {
        if (open) close('escape', 'keyboard');
      } else show('keyboard', 'last');
    } else return;
    event.preventDefault();
  };
  const later = (run: () => void, ms: number): void => {
    clearTimeout(timer.current);
    timer.current = setTimeout(run, ms);
  };
  const onPointerLeave = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    if (open) later(() => close('leave', 'pointer'), HOVER_CLOSE_MS);
    else clearTimeout(timer.current);
  };
  /** `openOn: 'hover'`: handlers of the trigger; the popup keeps the menu open (its submenus are inside it for React). */
  const triggerHover = hover
    ? {
        onPointerEnter: (event: PointerEvent<HTMLElement>): void => {
          if (event.pointerType === 'touch' || event.currentTarget.matches(':disabled, [aria-disabled="true"]')) return;
          clearTimeout(timer.current);
          if (open) return;
          later(() => show('pointer', null), HOVER_OPEN_MS);
        },
        onPointerLeave,
      }
    : undefined;
  const popupHover = hover ? { onPointerEnter: () => clearTimeout(timer.current), onPointerLeave } : undefined;
  const onTriggerClick = (event: MouseEvent<HTMLElement>): void => {
    const source = clickSource(event);
    // The mouse that rests on the trigger keeps the menu open; Enter moves focus into it.
    if (hover && source === 'pointer') {
      if (!open) show(source, null);
    } else if (hover && open && edge === null && source === 'keyboard') show(source, 'first');
    else if (open) close('trigger', source);
    else show(source, 'first');
  };
  const renderPopup = (labelledBy: string, className: string, style: CSSProperties | undefined): ReactNode =>
    open ? (
      <MenuRootContext value={root}>
        <MenuList id={menuId} className={className} style={style} labelledBy={labelledBy} popup={popup} autoFocus={edge} rest={popupHover}>
          {content}
        </MenuList>
      </MenuRootContext>
    ) : null;
  return { open, menuId, show, onTriggerKeyDown, onTriggerClick, triggerHover, renderPopup };
}

/**
 * APG Menu Button: a `Button` that opens a menu (`aria-haspopup="menu"`,
 * `aria-expanded`, `aria-controls` while open). Enter, Space and ArrowDown
 * open it on the first item, ArrowUp on the last.
 */
export function MenuButton(props: MenuButtonProps): ReactElement {
  const { menu, items, renderItem, open: _open, defaultOpen: _defaultOpen, onOpenChange: _onOpenChange, onAction: _onAction, placement: _placement, arrow: _arrow, openOn: _openOn, container: _container, submenuOpen: _submenuOpen, hoverDelay: _hoverDelay, indicator, renderTrigger, classNames, styles, ref, children, iconEnd, iconOnly, onClick, onKeyDown, onPointerEnter, onPointerLeave, className, id, ...button } = props;
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const autoId = useId();
  const triggerId = id ?? autoId;
  const popup = useMenuPopup(props, triggerRef, 'MenuButton');
  const setRef = useMergedRef(ref, triggerRef);
  const handlers = {
    onClick: compose<MouseEvent<HTMLButtonElement>>(onClick, popup.onTriggerClick),
    onKeyDown: compose<KeyboardEvent<HTMLButtonElement>>(onKeyDown, (event) => {
      // A loading or disabled trigger ignores activation; it may keep focus, so the keys still arrive.
      if (event.currentTarget.getAttribute('aria-disabled') !== 'true') popup.onTriggerKeyDown(event);
    }),
    onPointerEnter: compose<PointerEvent<HTMLButtonElement>>(onPointerEnter, popup.triggerHover?.onPointerEnter),
    onPointerLeave: compose<PointerEvent<HTMLButtonElement>>(onPointerLeave, popup.triggerHover?.onPointerLeave),
  };
  const aria = {
    id: triggerId,
    'aria-haspopup': 'menu',
    'aria-expanded': popup.open,
    'aria-controls': popup.open ? popup.menuId : undefined,
    'data-open': popup.open ? '' : undefined,
  } as const;
  const menuPopup = popup.renderPopup(triggerId, classNames?.menu ? `salmon-menu ${classNames.menu}` : 'salmon-menu', styles?.menu);
  if (renderTrigger) {
    const { disabled: ownDisabled, tone: _tone, variant: _variant, size: _size, shape: _shape, iconStart: _iconStart, fullWidth: _fullWidth, loading: _loading, loadingDelay: _loadingDelay, loadingLabel: _loadingLabel, spinner: _spinner, progress: _progress, progressLabel: _progressLabel, badge: _badge, floating: _floating, floatingScope: _floatingScope, ...dom } = button;
    const disabled = ownDisabled ?? use(ConfigContext)?.disabled;
    const own = { ...dom, ...aria, ...handlers, 'aria-disabled': disabled || dom['aria-disabled'], onClick: disabled ? preventDefault : handlers.onClick, ref: setRef, className, children } as unknown as ButtonRenderProps;
    return (
      <>
        {renderElement(renderTrigger, own)}
        {menuPopup}
      </>
    );
  }
  return (
    <>
      <Button
        {...(button as TriggerButtonProps)}
        // MenuButtonProps already requires a name with iconOnly; aria-label / aria-labelledby are in the spread above.
        {...({ iconOnly } as unknown as { iconOnly?: false })}
        ref={setRef}
        {...aria}
        {...handlers}
        className={className ? `salmon-menu-button ${className}` : 'salmon-menu-button'}
        iconEnd={
          indicator === false && iconEnd == null ? undefined : (
            <>
              {iconEnd}
              {indicator === false ? null : <span className="salmon-menu-button-indicator">{indicator ?? CHEVRON}</span>}
            </>
          )
        }
      >
        {children}
      </Button>
      {menuPopup}
    </>
  );
}
