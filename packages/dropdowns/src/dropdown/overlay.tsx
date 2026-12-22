'use client';

// Popup overlay of Select and Combobox on the shared overlay primitives
// (`useTopLayer`, `useOverlayPosition`, `useDismiss` from internal/): a portal
// into the theme scope (rendered only after a user action, never on the
// server), top layer, `placement` (`bottom-start`) with flip and shift measured in
// one layout effect, repositioned at most once per frame on scroll / resize
// while open, and outside-press dismissal through the shared dismiss stack.
// Escape on the trigger or input is handled there (it calls preventDefault, so
// the layer skips it); an Escape pressed anywhere else while this popup is
// the top layer (focus on the control that set a controlled `open`) closes
// it through the layer, and a modal dialog around it stays open. A closed
// dropdown renders none of this, so it has no listeners.
// `mode="sheet"` is the full-screen dialog of the adaptive popup:
// CSS fills the screen and overrides the placement transform.

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode, type RefObject, type UIEvent } from 'react';
import { createPortal } from 'react-dom';
import { useDismiss } from '@salmonui/core/internal/dismiss';
import { useOverlayPosition, useTopLayer } from '@salmonui/core/internal/overlay';

import type { PopupContext } from './core.js';
import type { DropdownControlProps } from './types.js';

export interface PopupProps {
  readonly anchorRef: RefObject<HTMLElement | null>;
  readonly context: PopupContext;
  readonly className: string;
  readonly style?: CSSProperties | undefined;
  readonly onOutsidePress: () => void;
  /** Escape that the trigger or input did not handle, while this popup is the top layer. */
  readonly onEscape: () => void;
  /** `placement` and `matchTriggerWidth` of the control. */
  readonly control: DropdownControlProps;
  readonly children: ReactNode;
  readonly role?: 'dialog' | undefined;
  readonly 'aria-label'?: string | undefined;
}

const BOX: CSSProperties = Object.freeze({ position: 'fixed', top: 0, left: 0, right: 'auto', bottom: 'auto', margin: 0 });

/** Inline size of the popup box; the anchor width is written by the overlay when it places the box. */
function widthStyle(match: boolean | number | undefined): CSSProperties | undefined {
  if (match === undefined || match === false) return undefined;
  const anchor = 'var(--salmon-overlay-anchor-width)';
  return match === true ? { inlineSize: anchor, minInlineSize: 0, maxInlineSize: 'none' } : { inlineSize: match, minInlineSize: anchor, maxInlineSize: 'calc(100vw - 16px)' };
}

/** Within this distance of the end the list counts as scrolled to its end (one row). */
const END_DISTANCE = 32;

/** Scroll handler of a popup list: the window update, `onPopupScroll` and `onScrollToEnd` (once per list length until it is scrolled away). */
export function useListScroll(count: number, control: DropdownControlProps, own: (() => void) | undefined): ((event: UIEvent<HTMLElement>) => void) | undefined {
  const reported = useRef(-1);
  const { onPopupScroll, onScrollToEnd } = control;
  if (!own && !onPopupScroll && !onScrollToEnd) return undefined;
  return (event) => {
    own?.();
    onPopupScroll?.(event);
    const el = event.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight > END_DISTANCE) reported.current = -1;
    else if (reported.current !== count) {
      reported.current = count;
      onScrollToEnd?.();
    }
  };
}

export function Popup(props: PopupProps) {
  const { context, anchorRef } = props;
  const sheet = context.mode === 'sheet';
  const ref = useRef<HTMLDivElement | null>(null);
  // Order matters: top layer (makes the box measurable), then placement.
  useTopLayer(ref);
  const place = useOverlayPosition(ref, anchorRef, { placement: props.control.placement ?? 'bottom-start', offset: 2, rtl: context.rtl, autoUpdate: !sheet });
  // Content that changes size after the first placement (a lazy grid popup, remote rows, a search
  // narrowing the list) is placed again, at most once per resize notification.
  useLayoutEffect(() => {
    const el = ref.current;
    const RO = el?.ownerDocument.defaultView?.ResizeObserver;
    if (!el || !RO || sheet) return;
    const observer = new RO(() => place());
    observer.observe(el);
    return () => observer.disconnect();
  }, [place, sheet]);
  useDismiss(ref, {
    onDismiss: (reason) => {
      if (reason === 'outside') props.onOutsidePress();
      else if (reason === 'escape') props.onEscape();
    },
    insideRefs: [anchorRef],
  });
  return createPortal(
    <div
      ref={ref}
      className={props.className}
      style={{ ...BOX, ...(sheet ? undefined : widthStyle(props.control.matchTriggerWidth)), ...props.style }}
      data-mode={context.mode}
      data-salmon-overlay=""
      role={props.role}
      aria-modal={props.role === 'dialog' ? true : undefined}
      aria-label={props['aria-label']}
      dir={context.rtl ? 'rtl' : undefined}
    >
      {props.children}
    </div>,
    context.container,
  );
}
