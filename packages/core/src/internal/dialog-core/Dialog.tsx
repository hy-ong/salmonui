'use client';

// Dialog core (APG Dialog (Modal), modeless
// dialogs follow the non-modal guidance), shared by the dialog family
// (Dialog, AlertDialog) and the drawer family. Built on the internal dialog host:
// a native <dialog> opened with showModal() / show(). A closed dialog
// renders nothing (unless `keepMounted`); drag and resize are a lazy chunk
// (`./drag.js`) loaded the first time `draggable` or `resizable` is true.

import {
  createContext,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type DialogHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
  type SyntheticEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { ConfigContext } from '../config.js';
import { useMergedRef } from '../merge-ref.js';
import { useDialogHost } from '../dialog-host.js';
import { pressSource, type PressSource } from '../press.js';
import { WatermarkContext } from '../watermark.js';
import type { DragController, DragOptions } from './drag.js';

export type DialogOpenChangeReason = 'trigger' | 'close' | 'closeButton' | 'escape' | 'outside' | 'submit' | 'confirm' | 'cancel' | 'api';

/** Second argument of `onOpenChange`. `preventDefault()` keeps an uncontrolled dialog as it is. */
export interface DialogOpenChangeEvent {
  readonly reason: DialogOpenChangeReason;
  readonly source: PressSource | 'api';
  /** The `<form method="dialog">` submitter's value (`reason: 'submit'`). */
  readonly returnValue?: string | undefined;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** Logical resize edges. */
export type DialogResizeEdge = 'top' | 'bottom' | 'start' | 'end' | 'topStart' | 'topEnd' | 'bottomStart' | 'bottomEnd';

/** A dialog offset from its placement: `x` along the inline axis (mirrored in RTL), `y` down. */
export interface DialogPosition {
  readonly x: number;
  readonly y: number;
}

export interface DialogSize {
  readonly width: number;
  readonly height: number;
}

export interface DialogLocaleText {
  /** Close button label. Default `"Close"`. */
  readonly close?: string | undefined;
  /** Live-region announcements of keyboard moves and resizes. */
  readonly moved?: ((position: DialogPosition) => string) | undefined;
  readonly resized?: ((size: DialogSize) => string) | undefined;
  /** Accessible label of the resize handles. Default `"Resize"`. */
  readonly resize?: string | undefined;
  /** Accessible label of the handle on one edge or corner. Default `resize` and the edge in words: `"Resize (bottom end)"`. */
  readonly resizeEdge?: ((edge: DialogResizeEdge) => string) | undefined;
}

export type {} from '../../locale.js';
declare module '../../locale.js' {
  interface LocaleCatalog {
    readonly dialog?: DialogLocaleText | undefined;
  }
}

export type DialogPart = 'closeButton';

export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'title' | 'onCancel' | 'onClose'> {
  /** Content parts: `Dialog.Title`, `Dialog.Description`, `Dialog.Body`, `Dialog.Footer`, `Dialog.Close`. */
  readonly children?: ReactNode;
  /** Rendered before the dialog with the dialog's context: usually a `Dialog.Trigger`. */
  readonly trigger?: ReactNode;
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean, event: DialogOpenChangeEvent) => void) | undefined;
  readonly onAfterOpen?: (() => void) | undefined;
  readonly onAfterClose?: (() => void) | undefined;
  /** showModal() (default) or show() (modeless: no backdrop, no focus containment). */
  readonly modal?: boolean | undefined;
  /** Escape and backdrop dismissal. `true` (default) = both, `false` = none; a key left out of the object is on. */
  readonly dismissible?: boolean | { readonly escape?: boolean | undefined; readonly outside?: boolean | undefined } | undefined;
  /** Press on the backdrop of a modal dialog. */
  readonly onOverlayPress?: ((event: PointerEvent) => void) | undefined;
  /** The close button in the top end corner (label `localeText.close`). Default true; false for an `AlertDialog`. */
  readonly closeButton?: boolean | undefined;
  /** Replaces the icon of the close button. */
  readonly closeIcon?: ReactNode;
  /** The backdrop of a modal dialog: dimmed (default), `'blur'` to also blur the page, or `false` for a transparent one (the page stays inert). */
  readonly backdrop?: boolean | 'blur' | undefined;
  /** Shows a skeleton in place of the `Body` content and hides the `Footer` and the built-in actions. */
  readonly loading?: boolean | undefined;
  /** Wraps or replaces everything inside the `<dialog>` element; receives the title, the content and the close button. */
  readonly renderContent?: ((content: ReactNode) => ReactNode) | undefined;
  /** Shorthand for a `Dialog.Title` at the top. */
  readonly title?: ReactNode;
  /** Element focused on open (else `[data-autofocus]`, else the first focusable); `false` keeps the platform default. */
  readonly initialFocus?: RefObject<HTMLElement | null> | false | undefined;
  /** Return focus to the invoker on close. Default true. */
  readonly returnFocus?: boolean | undefined;
  /** Modeless only: render the dialog inside this element (positioned in it) instead of in place. Mounted after hydration. Default the `popupContainer` of `ConfigProvider`. */
  readonly container?: Element | null | undefined;
  /** Render the closed `<dialog>` too (content in the server HTML). */
  readonly keepMounted?: boolean | undefined;
  /** `'center'` (default) or `'top'`. */
  readonly placement?: 'center' | 'top' | undefined;
  readonly position?: DialogPosition | undefined;
  readonly defaultPosition?: DialogPosition | undefined;
  readonly onPositionChange?: ((position: DialogPosition) => void) | undefined;
  readonly width?: number | string | undefined;
  readonly height?: number | string | undefined;
  readonly minHeight?: number | string | undefined;
  /** Fill the viewport, or only below the mobile width (640 px). */
  readonly fullScreen?: boolean | 'mobile' | undefined;
  /** Drag by `dragHandle` (default the title); lazy chunk. */
  readonly draggable?: boolean | undefined;
  /** CSS selector of the drag handle inside the dialog. Default `.salmon-dialog-title`. */
  readonly dragHandle?: string | undefined;
  readonly onMoveStart?: (() => void) | undefined;
  /** Per animation frame during a drag; not for React state. */
  readonly onMove?: ((position: DialogPosition) => void) | undefined;
  readonly onMoveEnd?: ((position: DialogPosition) => void) | undefined;
  /** Resize from `['bottomEnd']` (`true`) or the given edges; lazy chunk. */
  readonly resizable?: boolean | readonly DialogResizeEdge[] | undefined;
  readonly onResizeStart?: (() => void) | undefined;
  readonly onResize?: ((size: DialogSize) => void) | undefined;
  readonly onResizeEnd?: ((size: DialogSize) => void) | undefined;
  readonly localeText?: DialogLocaleText | undefined;
  readonly classNames?: Partial<Record<DialogPart, string>> | undefined;
  readonly styles?: Partial<Record<DialogPart, CSSProperties>> | undefined;
  /** The `<dialog>` element. */
  readonly ref?: Ref<HTMLDialogElement> | undefined;
}

interface DialogContextValue {
  readonly open: boolean;
  readonly request: (open: boolean, reason: DialogOpenChangeReason, source: PressSource | 'api', returnValue?: string) => void;
  readonly id: string;
  /** Points aria-labelledby / -describedby at the rendered parts; set while the dialog element is mounted. */
  readonly link: RefObject<(() => void) | null>;
  readonly loading: boolean | undefined;
}

const DialogContext = createContext<DialogContextValue | null>(null);
const useDialogContext = (): DialogContextValue => use(DialogContext) as DialogContextValue;

const cx = (...parts: (string | false | undefined)[]): string => parts.filter(Boolean).join(' ');
const NON_DOM = 'loadDrag loading container trigger defaultOpen onOpenChange onAfterOpen onAfterClose onOverlayPress initialFocus returnFocus keepMounted onPositionChange draggable dragHandle onMoveStart onMove onMoveEnd resizable minSize maxSize onResizeStart onResize onResizeEnd'.split(' ');
const noopSubscribe = (): (() => void) => () => {};
const isClient = (): boolean => true;
const isServer = (): boolean => false;
export const css = (v: number | string | undefined): string | undefined => (typeof v === 'number' ? `${v}px` : v);
const stopPropagation = (e: SyntheticEvent): void => e.stopPropagation();

/** @internal Whether the dialog around the caller is open. */
export const useDialogOpen = (): boolean => useDialogContext().open;

/** @internal The open triad with a cancellable request (`preventDefault()` when uncontrolled). */
export function useOpenRequest(props: Pick<DialogProps, 'open' | 'defaultOpen' | 'onOpenChange'>): [boolean, DialogContextValue['request']] {
  const [inner, setInner] = useState(props.defaultOpen ?? false);
  const controlled = props.open !== undefined;
  const open = controlled ? (props.open as boolean) : inner;
  // Set before any event can call `request`.
  const latest = useRef<{ props: typeof props; controlled: boolean; open: boolean }>(null as never);
  useLayoutEffect(() => {
    latest.current = { props, controlled, open };
  });
  const request: DialogContextValue['request'] = (next, reason, source, returnValue) => {
    const l = latest.current;
    if (next === l.open) return;
    let prevented = false;
    const event: DialogOpenChangeEvent = {
      reason,
      source,
      returnValue,
      get defaultPrevented() {
        return prevented;
      },
      preventDefault() {
        prevented = true;
      },
    };
    l.props.onOpenChange?.(next, event);
    if (!l.controlled && !prevented) setInner(next);
  };
  return [open, request];
}

/** The dot-form parts of `Dialog` and `Drawer`. */
export interface DialogParts {
  Trigger: typeof DialogTrigger;
  Close: typeof DialogClose;
  Title: typeof DialogTitle;
  Description: typeof DialogDescription;
  Body: typeof DialogBody;
  Footer: typeof DialogFooter;
  Spacer: typeof DialogSpacer;
}

/** @internal */
export interface RootProps extends DialogProps {
  readonly kind: 'dialog' | 'drawer' | 'alert';
  readonly side?: string | undefined;
  /** Limits of a drawer's resize in px, on the axis of its `side`. */
  readonly minSize?: number | undefined;
  readonly maxSize?: number | undefined;
  /** Loads the drag and resize chunk; the caller passes it, so the sidebar overlay and the Scheduler never bundle the chunk. */
  readonly loadDrag?: (() => Promise<typeof import('./drag.js')>) | undefined;
}

/**
 * @internal Shared by Dialog, Drawer and AlertDialog. Its own defaults are no close button and no
 * backdrop dismissal; `Dialog` and `Drawer` turn both on. `localeText` is used as
 * given: those three resolve it over the LocaleProvider's `dialog` family, so
 * a caller without a close button or drag (the sidebar overlay) never loads
 * the locale module into its lazy chunk.
 */
export function DialogRoot(props: RootProps): ReactElement {
  const [open, request] = useOpenRequest(props);
  const id = useId();
  // Hydration gate for `container` (inline: sharing internal/hydrated.js with a lazy importer splits it into its own chunk).
  const hydrated = useSyncExternalStore(noopSubscribe, isClient, isServer);
  const config = use(ConfigContext);
  const placed = props.modal === false && Boolean(props.container ?? config?.popupContainer);
  // `popupContainer` may read the DOM: a store snapshot, not the render body.
  const contained = useSyncExternalStore(noopSubscribe, () => (placed ? (props.container ?? config?.popupContainer?.(null) ?? null) : null), () => null);
  // A modal dialog (not `keepMounted`) renders in the nearest `dir` element or theme scope, else
  // the body, so it never nests in the page's <form>s and keeps their direction and theme: a
  // marker rendered in place first finds it. Server and hydration render the dialog in place
  // and closed (the same markup).
  const moved = props.modal !== false && !props.keepMounted;
  const [scope, setScope] = useState<Element>();
  const target = moved ? scope : contained;
  const portal = (node: ReactElement): ReactNode => (target ? createPortal(node, target) : node);
  // onAfterClose: after a real close (the surface may unmount with it).
  const was = useRef(open);
  useEffect(() => {
    if (was.current && !open) props.onAfterClose?.();
    was.current = open;
  });
  const link = useRef<(() => void) | null>(null);
  const value: DialogContextValue = { open, request, id, link, loading: props.loading };
  return (
    <DialogContext value={value}>
      {props.trigger}
      {(open || props.keepMounted) && (!placed || hydrated) ? (
        moved && hydrated && !scope ? (
          <template ref={(el) => void (el && setScope(el.closest('[dir],.salmon-theme-scope,body')!))} />
        ) : (
          portal(<DialogSurface {...props} container={contained} open={open && (hydrated || !moved)} request={request} id={id} link={link} hydrated={hydrated} />)
        )
      ) : null}
    </DialogContext>
  );
}

const CLOSE_ICON = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);

function DialogSurface(props: RootProps & { readonly open: boolean; readonly hydrated: boolean } & Omit<DialogContextValue, 'open' | 'loading'>): ReactElement {
  const { kind, side, open, request, id, link: linkRef, hydrated, children, modal = true, dismissible, closeButton, closeIcon, backdrop, renderContent, title, placement = 'center', position, defaultPosition, width, height, minHeight, fullScreen, localeText, classNames, styles, className, style, ref, ...rest } = props;
  // The other props are behavior, not DOM attributes.
  for (const key of NON_DOM) delete (rest as Record<string, unknown>)[key];
  const own = useRef<HTMLDialogElement | null>(null);
  const d = typeof dismissible === 'object' ? dismissible : { escape: dismissible, outside: dismissible };
  useDialogHost(own, {
    open,
    modal,
    escape: d.escape !== false,
    outside: d.outside === true,
    onOverlayPress: props.onOverlayPress,
    initialFocus: props.initialFocus,
    returnFocus: props.returnFocus,
    onAfterOpen: props.onAfterOpen,
    // The host reports Escape from a key, submissions as 'api' and outside presses from a pointer.
    onRequestClose: (reason, _, returnValue) => request(false, reason, reason === 'escape' ? 'keyboard' : reason === 'submit' ? 'api' : 'pointer', returnValue),
  });
  // A Watermark above also covers the open dialog (a modal one is in the top layer, over the page's).
  const watermark = use(WatermarkContext);
  useLayoutEffect(() => (open && own.current ? watermark?.(own.current) : undefined), [watermark, open]);
  // A modeless dialog in the server HTML is visible without JavaScript. One mounted later is opened
  // by the host: show() moves focus into it, which an `open` attribute does not.
  const [ssrOpen] = useState(() => open && !modal && !hydrated);
  // Position: controlled, or uncontrolled updated when a drag ends.
  const [innerPos, setInnerPos] = useState<DialogPosition | undefined>(defaultPosition);
  const pos = position ?? innerPos;
  // Labelled / described by the parts actually rendered (no dangling ids).
  const labelled = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  useLayoutEffect(() => {
    linkRef.current = () => {
      const el = own.current;
      if (!el) return;
      const link = (attr: string, part: string): void => {
        const target = `${id}-${part}`;
        el.querySelector(`[id="${target}"]`) ? el.setAttribute(attr, target) : el.removeAttribute(attr);
      };
      if (!labelled) link('aria-labelledby', 'title');
      if (rest['aria-describedby'] === undefined) link('aria-describedby', 'description');
    };
    linkRef.current();
  });
  // Drag and resize: the lazy chunk, loaded the first time it is needed.
  const loader = props.loadDrag;
  // `resizable`: true or an edge list (an empty list still loads the chunk).
  const dragOn = loader !== undefined && (props.draggable === true || !!props.resizable);
  const dragOptions: DragOptions = {
    props,
    position: pos ?? { x: 0, y: 0 },
    commit: (p) => {
      if (position === undefined) setInnerPos(p);
      props.onPositionChange?.(p);
      props.onMoveEnd?.(p);
    },
  };
  const controller = useRef<DragController | null>(null);
  // The chunk may load after later renders: it starts from the newest options.
  const latestDrag = useRef(dragOptions);
  useLayoutEffect(() => {
    latestDrag.current = dragOptions;
    controller.current?.update(dragOptions);
  });
  useEffect(() => {
    const el = own.current;
    if (!dragOn || !el) return;
    let live = true;
    void (loader as NonNullable<typeof loader>)().then((m) => {
      if (live) controller.current = m.attachDrag(el, latestDrag.current);
    });
    return () => {
      live = false;
      controller.current?.destroy();
      controller.current = null;
    };
    // The options reach the controller through `latestDrag` and update().
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragOn]);
  const setRef = useMergedRef(ref, own);
  // The close button comes last, so opening focuses the first control of the content, not it.
  const content = (
    <>
      {title === undefined ? null : <DialogTitle>{title}</DialogTitle>}
      {children}
      {closeButton ? (
        <button
          type="button"
          className={cx('salmon-dialog-close-button', classNames?.closeButton)}
          style={styles?.closeButton}
          aria-label={localeText?.close ?? 'Close'}
          onClick={(e) => request(false, 'closeButton', pressSource(e))}
        >
          {closeIcon ?? CLOSE_ICON}
        </button>
      ) : null}
    </>
  );
  return (
    <dialog
      // React events cross portals: a form inside never submits or resets a form around the dialog's place
      // (an own `onSubmit` / `onReset` replaces this).
      onSubmit={stopPropagation}
      onReset={stopPropagation}
      role={kind === 'alert' ? 'alertdialog' : undefined}
      {...rest}
      open={ssrOpen || undefined}
      ref={setRef}
      className={cx(kind === 'drawer' && 'salmon-drawer', 'salmon-dialog', className)}
      data-kind={kind}
      data-side={side}
      data-salmon-overlay={open ? '' : undefined}
      data-placement={kind === 'drawer' ? undefined : placement}
      data-modal={modal ? '' : undefined}
      data-backdrop={backdrop === false ? 'none' : backdrop === 'blur' ? 'blur' : undefined}
      data-contained={!modal && props.container ? '' : undefined}
      data-full-screen={fullScreen === true ? 'always' : fullScreen || undefined}
      style={{
        width: css(width),
        height: css(height),
        minHeight: css(minHeight),
        ...(pos ? { '--salmon-dialog-x': `${pos.x}px`, '--salmon-dialog-y': `${pos.y}px` } : null),
        ...style,
      }}
    >
      {renderContent ? renderContent(content) : content}
    </dialog>
  );
}

/** Props the trigger computes for its element (spread them in `render`). */
export type DialogTriggerRenderProps = ButtonHTMLAttributes<HTMLButtonElement> & { readonly ref?: Ref<HTMLButtonElement> | undefined };

export interface DialogTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly render?: ((props: DialogTriggerRenderProps) => ReactElement) | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

function dialogButton(props: DialogTriggerProps, base: string, extra: object, onPress: (event: MouseEvent<HTMLButtonElement>) => void): ReactElement {
  const { render, onClick, className, type, ...rest } = props;
  const computed: DialogTriggerRenderProps = {
    ...rest,
    ...extra,
    type: type ?? 'button',
    className: cx(base, className),
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (!event.defaultPrevented) onPress(event);
    },
  };
  return render ? render(computed) : <button {...computed} />;
}

/** Opens the dialog (`aria-haspopup="dialog"`, `aria-expanded`); `render` swaps the element. Use it in `trigger`. */
export function DialogTrigger(props: DialogTriggerProps): ReactElement {
  const ctx = useDialogContext();
  return dialogButton(props, 'salmon-dialog-trigger', { 'aria-haspopup': 'dialog', 'aria-expanded': ctx.open }, (e) => ctx.request(!ctx.open, 'trigger', pressSource(e)));
}

/** Closes the dialog (`reason: 'close'`); `render` swaps the element. */
export function DialogClose(props: DialogTriggerProps): ReactElement {
  const ctx = useDialogContext();
  return dialogButton(props, 'salmon-dialog-close', {}, (e) => ctx.request(false, 'close', pressSource(e)));
}

export interface DialogTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * Content after the title text, such as status badges: spaced from the
   * text and from each other and centered on it, wrapping below a title too
   * long for the line. Part of the heading, so it is read in the dialog's
   * accessible name.
   */
  readonly endAdornment?: ReactNode;
}

/** A title or description that mounts after the dialog (lazy content) labels it without a render of the dialog. */
function useLinkedPart({ link }: DialogContextValue): void {
  useLayoutEffect(() => link.current?.(), [link]);
}

/** Heading (`<h2 class="salmon-dialog-title">`); labels the dialog and is the default drag handle. */
export function DialogTitle(props: DialogTitleProps): ReactElement {
  const ctx = useDialogContext();
  useLinkedPart(ctx);
  const { endAdornment, children, ...rest } = props;
  if (endAdornment == null || endAdornment === false) return <h2 id={`${ctx.id}-title`} {...rest} className={cx('salmon-dialog-title', props.className)}>{children}</h2>;
  return (
    <h2 id={`${ctx.id}-title`} {...rest} className={cx('salmon-dialog-title', props.className)} data-adorned="">
      <span className="salmon-dialog-title-text">{children}</span>
      <span className="salmon-dialog-title-adornment">{endAdornment}</span>
    </h2>
  );
}

/** Description (`<p class="salmon-dialog-description">`); describes the dialog. */
export function DialogDescription(props: HTMLAttributes<HTMLParagraphElement>): ReactElement {
  const ctx = useDialogContext();
  useLinkedPart(ctx);
  return <p id={`${ctx.id}-description`} {...props} className={cx('salmon-dialog-description', props.className)} />;
}

/** Scrolling content region (`.salmon-dialog-body`); a skeleton while the dialog is `loading`. */
export function DialogBody(props: HTMLAttributes<HTMLDivElement>): ReactElement {
  const className = cx('salmon-dialog-body', props.className);
  if (!use(DialogContext)?.loading) return <div {...props} className={className} />;
  return (
    <div {...props} className={className} aria-busy="true">
      <div className="salmon-dialog-skeleton" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

/** Action row (`.salmon-dialog-footer`); nothing while the dialog is `loading`. */
export function DialogFooter(props: HTMLAttributes<HTMLDivElement>): ReactElement | null {
  if (use(DialogContext)?.loading) return null;
  return <div {...props} className={cx('salmon-dialog-footer', props.className)} />;
}

/** Flexible space in `Footer` (`.salmon-dialog-spacer`, `aria-hidden`): the actions after it go to the end, the ones before it stay at the start. */
export function DialogSpacer(props: HTMLAttributes<HTMLDivElement>): ReactElement {
  return <div aria-hidden {...props} className={cx('salmon-dialog-spacer', props.className)} />;
}

/** @internal The dot-form parts, shared with `Drawer`. */
export const PARTS = { Trigger: DialogTrigger, Close: DialogClose, Title: DialogTitle, Description: DialogDescription, Body: DialogBody, Footer: DialogFooter, Spacer: DialogSpacer };
