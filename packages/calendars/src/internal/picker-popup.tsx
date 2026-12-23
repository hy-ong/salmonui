'use client';

// Popup layer of the calendar pickers, in their lazy popup chunks:
// the top-layer popover or `<dialog>` sheet on the shared overlay
// primitives, and the `aria-activedescendant` bridge of the time lists.

import { createContext, Fragment, use, useEffect, useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode, type Ref, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useDismiss } from '@salmonui/core/internal/dismiss';
import { focusableIn, useFocusScope } from '@salmonui/core/internal/focus-scope';
import { closeFocusReturn, openFocusReturn, settleFocusReturn } from '@salmonui/core/internal/focus-return';
import { keepModal } from '@salmonui/core/internal/keep-modal';
import { modalHostOf } from '@salmonui/core/internal/modal-host';
import { useOverlayPosition, useTopLayer } from '@salmonui/core/internal/overlay';
import { isRtl } from '@salmonui/core/internal/rtl';
import { sourceOf, type ChangeSource, type FocusOpenFlags, type PickerPanelProps } from './picker.js';

export interface PickerPopupProps extends PickerPanelProps {
  readonly mode: 'popover' | 'modal';
  readonly anchorRef: RefObject<HTMLElement | null>;
  /** Elements that count as inside (the field root). */
  readonly insideRef: RefObject<HTMLElement | null>;
  readonly focusOpen: { readonly current: FocusOpenFlags };
  readonly id?: string | undefined;
  readonly role?: 'dialog' | undefined;
  readonly 'aria-label'?: string | undefined;
  readonly 'aria-labelledby'?: string | undefined;
  readonly className: string;
  readonly style?: CSSProperties | undefined;
  readonly children: ReactNode;
  readonly onDismiss: (reason: 'escape' | 'outside' | 'tab') => void;
}

// The `renderFooter` content of the popup around a panel; the panel places it above its buttons.
const FooterContext = createContext<(() => ReactNode) | undefined>(undefined);

/** The `renderFooter` content, above the first button row of the panel. */
export function PickerFooter() {
  const footer = use(FooterContext)?.();
  return footer ? <div className="salmon-picker__footer">{footer}</div> : null;
}

// The geometry the shared overlay positioning expects (internal/overlay.tsx).
const POPOVER_BOX: CSSProperties = Object.freeze({ position: 'fixed', top: 0, left: 0, right: 'auto', bottom: 'auto', margin: 0 });

const noopSubscribe = (): (() => void) => () => {};

/**
 * Where the popup renders: `container`, else the `popupContainer` of
 * `ConfigProvider`; `null` keeps it in the picker, as an element outside the
 * open modal dialog around the picker does (it is inert).
 */
function usePopupContainer(container: Element | null | undefined, anchorRef: RefObject<HTMLElement | null>): Element | null {
  const config = use(ConfigContext);
  // Store snapshots: `popupContainer` may read the DOM, which a render body must not.
  return useSyncExternalStore(
    noopSubscribe,
    () => {
      const target = container ?? config?.popupContainer?.(anchorRef.current) ?? null;
      const host = target && modalHostOf(anchorRef.current);
      return host && !host.contains(target) ? null : target;
    },
    () => null,
  );
}

/**
 * Tab order of a popup rendered away from the picker: as if it followed the
 * field, where it renders by default. A list popup (no `dialog`) keeps focus
 * in the field, so Tab there does not enter it.
 */
function useTabOrder(ref: RefObject<HTMLElement | null>, rootRef: RefObject<HTMLElement | null>, enabled: boolean, enter: boolean): void {
  useLayoutEffect(() => {
    const popup = ref.current;
    const root = rootRef.current;
    if (!enabled || !popup || !root) return;
    const onKeyDown = (e: globalThis.KeyboardEvent): void => {
      if (e.key !== 'Tab' || e.defaultPrevented) return;
      const inside = e.currentTarget === popup;
      const from = focusableIn(inside ? popup : root);
      if (e.target !== from.at(inside && e.shiftKey ? 0 : -1) || (!inside && (e.shiftKey || !enter))) return;
      const to = focusableIn(inside ? root : popup).at(inside ? -1 : 0);
      if (!to) return;
      to.focus();
      // Leaving forward: the browser moves on from the end of the field.
      if (!inside || e.shiftKey) e.preventDefault();
    };
    popup.addEventListener('keydown', onKeyDown);
    root.addEventListener('keydown', onKeyDown);
    return () => {
      popup.removeEventListener('keydown', onKeyDown);
      root.removeEventListener('keydown', onKeyDown);
    };
  }, [ref, rootRef, enabled, enter]);
}

/**
 * The popup, on the shared overlay primitives.
 * Mounted only while open (never in server HTML) and rendered
 * inside the picker root, so focus moving into it stays inside the field
 * group, or into `container`. Popover mode: top layer (`useTopLayer`), placed at the field
 * with flip and shift (`useOverlayPosition`, re-placed when the content
 * changes size), dismissed by an outside press, focus leaving or an Escape
 * pressed outside the picker (`useDismiss`); Tab leaves (`useFocusScope`).
 * Modal mode: a `<dialog>` shown with `showModal()` as a bottom sheet; Tab is
 * contained and a press on the backdrop dismisses.
 */
export function PickerPopup(props: PickerPopupProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { mode, anchorRef, insideRef, focusOpen } = props;
  const popover = mode === 'popover';
  const dismiss = useRef(props.onDismiss);
  useLayoutEffect(() => {
    dismiss.current = props.onDismiss;
  });
  const container = usePopupContainer(props.container, anchorRef);
  const rtl = useSyncExternalStore(noopSubscribe, () => container !== null && isRtl(anchorRef.current), () => false);
  useTopLayer(ref, popover);
  const place = useOverlayPosition(ref, () => (popover ? anchorRef.current : null), { placement: props.placement ?? 'bottom-start', offset: 4, margin: 4, autoUpdate: popover });
  // Escape in the popup or the field is handled by the picker's own key handlers (they call
  // preventDefault, so the layer skips it); an Escape pressed anywhere else while this popup is the
  // top layer (focus on the control that opened it through `open` or `ref.open()`) closes it here.
  useDismiss(ref, { onDismiss: (reason) => dismiss.current(reason === 'focus-outside' ? 'tab' : reason), insideRefs: [insideRef], outsidePress: popover, focusOutside: popover });
  useFocusScope(ref, { autoFocus: false, tab: popover ? 'leave' : 'contain', restoreFocus: false });
  useTabOrder(ref, insideRef, popover && container !== null, props.role === 'dialog');
  const session = useRef({});
  useLayoutEffect(() => {
    const popup = ref.current;
    if (!popup) return;
    if (!popover) {
      const dialog = popup as HTMLDialogElement;
      const doc = dialog.ownerDocument;
      // Closing and returning focus wait for a microtask (focus-return.ts): StrictMode's remount
      // takes them back, so focus does not leave the sheet and come back.
      const key = [dialog];
      const previous = openFocusReturn(session.current, key, doc);
      if (typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
      // The content's focus effect ran before showModal(), while the closed dialog could not take
      // focus: focus its marked element now (the selected day); without one, showModal()'s choice stays.
      dialog.querySelector<HTMLElement>('[data-salmon-focus]')?.focus({ preventScroll: true });
      const release = keepModal(dialog, () => dialog.isConnected);
      // As the dialog host does: close, then return focus to the element focused before showModal()
      // (the field or its trigger). A picker's own refocus runs while the sheet is still modal (the
      // field is inert); on an unmount this runs after React removed the sheet, with focus on the body.
      return () => {
        release();
        closeFocusReturn(session.current, dialog, key, previous, () => {
          focusOpen.current.returning = true;
          if (dialog.open) dialog.close();
          const active = doc.activeElement;
          if (previous?.isConnected && (!active || active === doc.body || dialog.contains(active))) previous.focus({ preventScroll: true });
          focusOpen.current.returning = false;
        });
      };
    }
    settleFocusReturn(session.current);
    // Content that renders after the first placement (today, the time list) changes the size: place again.
    if (typeof ResizeObserver !== 'function') return;
    const observer = new ResizeObserver(() => place());
    observer.observe(popup);
    return () => observer.disconnect();
  }, [popover, place, focusOpen]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>): void => {
    if (e.key === 'Escape' || (e.altKey && e.key === 'ArrowUp')) {
      e.preventDefault();
      e.stopPropagation();
      dismiss.current('escape');
    }
  };
  const common = {
    id: props.id,
    role: props.role,
    'aria-label': props['aria-label'],
    'aria-labelledby': props['aria-labelledby'],
    'aria-modal': props.role === 'dialog' && !popover ? true : undefined,
    className: props.className,
    // Away from the picker it does not inherit the direction.
    dir: container ? (rtl ? 'rtl' : 'ltr') : undefined,
    'data-mode': mode,
    'data-salmon-overlay': '',
    onKeyDown,
  };
  const content = <FooterContext value={props.renderFooter}>{props.renderPanel ? props.renderPanel(props.children) : props.children}</FooterContext>;
  const render = (node: ReactNode): ReactNode => (container ? createPortal(node, container) : node);
  if (!popover) {
    return render(
      <dialog
        {...common}
        style={props.style}
        ref={(el) => {
          ref.current = el;
        }}
        onCancel={(e) => {
          // A file input in custom content fires a bubbling `cancel` when its picker is dismissed.
          if (e.target !== e.currentTarget) return;
          e.preventDefault();
          dismiss.current('escape');
        }}
        onClick={(e) => {
          // A press on the backdrop targets the dialog itself, outside its box.
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss.current('outside');
        }}
      >
        {content}
      </dialog>,
    );
  }
  return render(
    <div
      {...common}
      style={props.style ? { ...POPOVER_BOX, ...props.style } : POPOVER_BOX}
      ref={(el) => {
        ref.current = el;
      }}
    >
      {content}
    </div>,
  );
}

export interface PickerActionsProps extends Pick<PickerPanelProps, 'renderAction'> {
  readonly ref?: Ref<HTMLDivElement> | undefined;
  /** Visible button texts; a button without one is not shown. */
  readonly now?: string | undefined;
  readonly cancel?: string | undefined;
  readonly apply?: string | undefined;
  readonly nowDisabled?: boolean | undefined;
  readonly applyDisabled?: boolean | undefined;
  readonly onNow?: ((source: ChangeSource) => void) | undefined;
  readonly onCancel?: ((source: ChangeSource) => void) | undefined;
  readonly onApply?: ((source: ChangeSource) => void) | undefined;
}

/** The button row of a popup: Now at the start, Cancel and Apply at the end. */
export function PickerActions(props: PickerActionsProps) {
  if (!props.now && !props.cancel && !props.apply) return null;
  const button = (action: 'now' | 'cancel' | 'apply', run: ((source: ChangeSource) => void) | undefined, disabled = false): ReactNode => {
    const text = props[action];
    if (!text) return null;
    const onClick = (e?: Parameters<typeof sourceOf>[0]): void => run?.(sourceOf(e));
    if (props.renderAction) return <Fragment key={action}>{props.renderAction({ action, text, disabled, onClick })}</Fragment>;
    return (
      <button key={action} type="button" className="salmon-picker__button" data-now={action === 'now' ? '' : undefined} data-primary={action === 'apply' ? '' : undefined} disabled={disabled} onClick={onClick}>
        {text}
      </button>
    );
  };
  return (
    <div ref={props.ref} className="salmon-picker__actions">
      {button('now', props.onNow, props.nowDisabled)}
      {button('cancel', props.onCancel)}
      {button('apply', props.onApply, props.applyDisabled)}
    </div>
  );
}

/**
 * Keeps `aria-activedescendant` / `aria-controls` on the focused element of
 * the field while a listbox popup is open (focus stays in the field). Attributes are written to the DOM, never through React state.
 */
export function useActiveDescendant(open: boolean, controlRef: RefObject<HTMLElement | null>, listId: string, activeId: string | null): void {
  useEffect(() => {
    const control = controlRef.current;
    if (!control) return;
    const doc = control.ownerDocument;
    const clear = (): void => {
      for (const el of control.querySelectorAll('[aria-activedescendant]')) {
        el.removeAttribute('aria-activedescendant');
        el.removeAttribute('aria-controls');
      }
    };
    const apply = (): void => {
      clear();
      const el = doc.activeElement;
      if (!open || !activeId || !el || !control.contains(el) || el.tagName === 'BUTTON') return;
      el.setAttribute('aria-activedescendant', activeId);
      el.setAttribute('aria-controls', listId);
    };
    apply();
    control.addEventListener('focusin', apply);
    return () => {
      control.removeEventListener('focusin', apply);
      clear();
    };
  }, [open, controlRef, listId, activeId]);
}

