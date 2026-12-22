'use client';

// Drawer:
// a modal (or modeless) dialog docked to a logical edge, on the shared dialog
// core (`dialog-core/`, the native <dialog> host). Escape, a backdrop press and
// the close button close it by default. Resizing is the dialog core's lazy
// drag chunk. A drawer opened from another one pushes it inward. The
// Navigation category's SidebarLayout overlay mode renders the same core.

import { createContext, use, useLayoutEffect, useReducer, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { css, DialogRoot, DialogTitle, PARTS, useDialogOpen, type DialogParts, type DialogProps } from '@salmonui/core/internal/dialog-core/Dialog';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { dismissal } from '../internal/dismissal.js';

export interface DrawerProps extends Omit<DialogProps, 'placement' | 'position' | 'defaultPosition' | 'onPositionChange' | 'draggable' | 'dragHandle' | 'onMoveStart' | 'onMove' | 'onMoveEnd' | 'resizable' | 'onResizeStart' | 'onResize' | 'onResizeEnd'> {
  /** Edge the panel slides from: logical `'start'` / `'end'` (default), or `'top'` / `'bottom'`. */
  readonly side?: 'start' | 'end' | 'top' | 'bottom' | undefined;
  /** Inline size (start / end) or block size (top / bottom): `'default'` (320 px), `'large'` (736 px), a number in px or a CSS length. */
  readonly size?: 'default' | 'large' | number | (string & {}) | undefined;
  /** Actions at the end of the title row. Use it with the `title` prop. */
  readonly extra?: ReactNode;
  /** Resize by dragging the inner edge (or its arrow keys); lazy chunk. */
  readonly resizable?: boolean | undefined;
  /** Smallest size in px while resizing. Default 120. */
  readonly minSize?: number | undefined;
  /** Largest size in px while resizing. Default the screen. */
  readonly maxSize?: number | undefined;
  readonly onResizeStart?: (() => void) | undefined;
  /** Per animation frame during a resize; not for React state. */
  readonly onResize?: ((size: number) => void) | undefined;
  readonly onResizeEnd?: ((size: number) => void) | undefined;
  /** How far this drawer moves inward while a drawer inside it is open: px or a CSS length, `true` (default) for 180 px, `false` to stay. */
  readonly push?: boolean | number | string | undefined;
  /** Fill the screen whatever `side` and `size` are (`true`), or only below the mobile width (`'mobile'`, 640 px, as Dialog). */
  readonly fullScreen?: boolean | 'mobile' | undefined;
}

const loadDrag = (): Promise<typeof import('@salmonui/core/internal/dialog-core/drag')> => import('@salmonui/core/internal/dialog-core/drag');
const INNER_EDGE = { start: 'end', end: 'start', top: 'bottom', bottom: 'top' } as const;

/** Counts the open drawers directly inside a drawer. */
const PushContext = createContext<((delta: number) => void) | null>(null);

/** Reports the open state of the drawer whose context it is rendered in to the drawer around it. */
function PushParent({ push }: { readonly push: (delta: number) => void }): null {
  const open = useDialogOpen();
  useLayoutEffect(() => {
    if (!open) return;
    push(1);
    return () => push(-1);
  }, [open, push]);
  return null;
}

/**
 * Drawer (`.salmon-drawer`): a modal (or modeless) dialog docked to an edge,
 * on the same dialog host. Escape, a backdrop press and the close button close it by default.
 * The Navigation category's Sidebar overlay mode renders it.
 */
// eslint-disable-next-line @typescript-eslint/no-namespace
export declare namespace Drawer {
  export const Trigger: DialogParts['Trigger'];
  export const Close: DialogParts['Close'];
  export const Title: DialogParts['Title'];
  export const Description: DialogParts['Description'];
  export const Body: DialogParts['Body'];
  export const Footer: DialogParts['Footer'];
  export const Spacer: DialogParts['Spacer'];
}
export function Drawer(props: DrawerProps): ReactElement {
  const { side = 'end', size, style, dismissible, closeButton = true, title, extra, children, trigger, resizable, onResize, onResizeEnd, push = true, ...rest } = props;
  const localeText = useLocaleText('dialog', props.localeText);
  const parent = use(PushContext);
  const [nested, pushSelf] = useReducer((count: number, delta: number) => count + delta, 0);
  const axis = side === 'top' || side === 'bottom' ? 'height' : 'width';
  const vars: Record<string, string | undefined> = {};
  if (size !== undefined && size !== 'default') vars['--salmon-drawer-size'] = size === 'large' ? '736px' : css(size);
  if (typeof push !== 'boolean') vars['--salmon-drawer-push'] = css(push);
  return (
    <PushContext value={pushSelf}>
      <DialogRoot
        {...rest}
        trigger={
          <>
            {parent ? <PushParent push={parent} /> : null}
            {trigger}
          </>
        }
        title={extra == null ? title : undefined}
        closeButton={closeButton}
        localeText={localeText}
        dismissible={dismissal(dismissible)}
        kind="drawer"
        side={side}
        data-pushed={nested > 0 && push !== false && rest.fullScreen !== true ? '' : undefined}
        style={{ ...style, ...vars } as CSSProperties}
        loadDrag={loadDrag}
        resizable={resizable ? [INNER_EDGE[side]] : undefined}
        onResize={onResize && ((s) => onResize(s[axis]))}
        onResizeEnd={onResizeEnd && ((s) => onResizeEnd(s[axis]))}
      >
        {extra == null ? null : (
          <div className="salmon-drawer-header">
            {title === undefined ? null : <DialogTitle>{title}</DialogTitle>}
            <div className="salmon-drawer-extra">{extra}</div>
          </div>
        )}
        {children}
      </DialogRoot>
    </PushContext>
  );
}

Object.assign(Drawer, PARTS);
