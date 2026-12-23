// Toast queue store (`toast-queue`). Framework-agnostic: no React
// at runtime (type-only imports) and no DOM globals at module level. Timers
// go through injected clock functions so Node tests drive time. The same
// `subscribe` / `getSnapshot` pattern as the Data Grid engine store; the
// `Toaster` reads it with `useSyncExternalStore` and narrow selectors.
//
// Rules:
// - The first `max` toasts (insertion order) are visible; the rest wait and
//   start counting down only when they become visible. With
//   `overflow: 'dropOldest'` nothing waits: a toast over `max` closes the oldest.
// - `duration` defaults to 5000 ms; a loading toast and a toast with actions
//   do not auto-dismiss unless `duration` is set (WCAG 2.2.1); `Infinity` (or
//   any non-positive value) keeps the toast.
// - Adding an `id` that is on screen or waiting replaces that toast in place
//   and restarts its timer.
// - `pause()` / `resume()` nest; resuming restarts each visible timer with
//   its remaining time.
// - A closing toast stays in `visible` with `closing: true` for the exit
//   transition (`EXIT_MS`), then leaves and frees its slot.
// - On the server `add()` is a no-op (and a development warning): one module
//   instance would otherwise serve every request.
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { DEV, warnOnce } from '@salmonui/core/internal/dev';

/** Color role: the neutral scale plus the five theme seeds. */
export type ToastTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';

/** Why a toast closed; `'overflow'` is the oldest one dropped by `overflow: 'dropOldest'`. */
export type ToastCloseReason = 'timeout' | 'dismiss' | 'action' | 'programmatic' | 'overflow';

/** Where a toast sits; logical, so `Start` / `End` follow `dir`. */
export type ToastPlacement = 'topStart' | 'top' | 'topEnd' | 'bottomStart' | 'bottom' | 'bottomEnd';

/** `'notification'`: a card with title, description and actions. `'message'`: a compact line as wide as its text. */
export type ToastVariant = 'notification' | 'message';

/** What happens to a toast over `max`: it waits (`'queue'`) or closes the oldest one (`'dropOldest'`). */
export type ToastOverflow = 'queue' | 'dropOldest';

/** A button in the toast. */
export interface ToastAction {
  /** The visible button label. */
  label: ReactNode;
  /**
   * Keyboard hint announced with the toast, for example "Undo with F6 then
   * Enter". Required: the toast may be gone before a pointer reaches it.
   */
  altText: string;
  /** Runs on press; the toast then closes with reason `'action'` unless `event.preventDefault()` is called. */
  onAction?: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
}

/** Passed to `onBeforeClose`; `preventDefault()` keeps the toast open. */
export interface ToastBeforeCloseEvent {
  readonly id: string;
  readonly reason: ToastCloseReason;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** Passed to `onClose`. */
export interface ToastCloseEvent {
  readonly id: string;
  readonly reason: ToastCloseReason;
}

/** The object passed to `queue.add()` and `queue.update()`. */
export interface ToastOptions {
  /** Your own id. Adding an id that is already shown replaces that toast. Default: a generated one. */
  id?: string | undefined;
  /** Heading line. */
  title?: ReactNode;
  /** Body text under the title. */
  description?: ReactNode;
  /** Replaces the default layout (icon, title, description, actions). */
  content?: ReactNode;
  /** Color role; `'danger'` toasts are `role="alert"`. Default `'neutral'`. */
  tone?: ToastTone | undefined;
  /** Replaces the built-in tone icon; `false` hides it. Always decorative. */
  icon?: ReactNode | false;
  /** Shows a spinning icon and keeps the toast until it is updated or dismissed. */
  loading?: boolean | undefined;
  /** Layout of this toast. Default: the `Toaster`'s `variant`. */
  variant?: ToastVariant | undefined;
  /** Position of this toast. Default: the `Toaster`'s `placement`. */
  placement?: ToastPlacement | undefined;
  /**
   * Time on screen in ms. Default 5000, or `Infinity` when the toast is
   * `loading` or has actions; `Infinity` keeps it until dismissed. Counts only
   * while visible and not paused.
   */
  duration?: number | undefined;
  /**
   * Pauses the timers while the pointer is over this toast. Focus and a hidden
   * document always pause. Default: the `Toaster`'s `pauseOnHover`.
   */
  pauseOnHover?: boolean | undefined;
  /** Shows a close button; Escape on the focused toast also closes it. Default `false`. */
  dismissible?: boolean | undefined;
  /** Shows the countdown bar (a CSS animation paused with the timer). */
  progress?: boolean | undefined;
  /** Buttons in the toast. */
  actions?: readonly ToastAction[] | undefined;
  /** Extra class on the toast element. */
  className?: string | undefined;
  /** Inline style on the toast element, for example a width. */
  style?: CSSProperties | undefined;
  /** Called when the toast enters the visible stack. */
  onOpen?: ((id: string) => void) | undefined;
  /** Called before the toast closes; `event.preventDefault()` keeps it. */
  onBeforeClose?: ((event: ToastBeforeCloseEvent) => void) | undefined;
  /** Called when the toast closes, with the reason. */
  onClose?: ((event: ToastCloseEvent) => void) | undefined;
  /** Called on a click anywhere in the toast. */
  onClick?: ((event: MouseEvent<HTMLElement>) => void) | undefined;
}

/** A toast in the queue: its options plus store state. */
export interface ToastState extends ToastOptions {
  /** Stable id returned by `queue.add()`. */
  readonly id: string;
  /** True during the exit transition. */
  readonly closing: boolean;
  /** Increments when the timer restarts (an update of `duration`), so the countdown bar restarts. */
  readonly run: number;
}

/** What `getSnapshot()` returns; a new object on every change. */
export interface ToastQueueSnapshot {
  /** Every toast, oldest first: the visible ones, then the waiting ones. */
  readonly toasts: readonly ToastState[];
  /** The first `max` toasts; the same array while they do not change. */
  readonly visible: readonly ToastState[];
  /** True while paused (hover, focus, hidden document or `pause()`). */
  readonly paused: boolean;
}

export interface ToastQueueOptions {
  /** Visible toasts. Default 5. */
  max?: number | undefined;
  /** What happens over `max`. Default `'queue'`. */
  overflow?: ToastOverflow | undefined;
  /** Clock for tests. Default `Date.now`. */
  now?: (() => number) | undefined;
  /** Timer for tests. Default `globalThis.setTimeout`. */
  setTimeout?: ((callback: () => void, ms: number) => unknown) | undefined;
  /** Timer for tests. Default `globalThis.clearTimeout`. */
  clearTimeout?: ((handle: unknown) => void) | undefined;
}

/** What `open()` and the shorthand methods return. */
export interface ToastHandle {
  /** The toast id; `''` on the server. */
  readonly id: string;
  /** Resolves when the toast closes. */
  readonly closed: Promise<ToastCloseEvent>;
  /** Merges options into the toast. */
  update(options: ToastOptions): void;
  /** Closes the toast. */
  dismiss(): void;
}

/** A shorthand method: the title (or an options object), then further options. */
export type ToastShorthand = (title: ReactNode | ToastOptions, options?: ToastOptions) => ToastHandle;

/** A toast queue: the global `toast`, or your own from `createToastQueue()`. */
export interface ToastQueue {
  /** Adds a toast and returns its id. A no-op returning `''` on the server. */
  add(options: ToastOptions): string;
  /** Adds a toast and returns its handle, whose `closed` promise can be awaited. */
  open(options: ToastOptions): ToastHandle;
  /** `open()` with `tone: 'success'`. */
  readonly success: ToastShorthand;
  /** `open()` with `tone: 'info'`. */
  readonly info: ToastShorthand;
  /** `open()` with `tone: 'warning'`. */
  readonly warning: ToastShorthand;
  /** `open()` with `tone: 'danger'`. */
  readonly error: ToastShorthand;
  /** `open()` with `loading: true`. */
  readonly loading: ToastShorthand;
  /** Merges options into a toast; a new `duration` restarts its timer. */
  update(id: string, options: ToastOptions): void;
  /**
   * Closes a toast, or every toast without an id (waiting toasts leave
   * silently). `reason` defaults to `'programmatic'`.
   */
  dismiss(id?: string, reason?: ToastCloseReason): void;
  /** Pauses every timer; calls nest, each `pause()` needs a `resume()`. */
  pause(): void;
  /** Undoes one `pause()`; timers continue with their remaining time. */
  resume(): void;
  /** Sets the number of visible toasts. */
  setMax(max: number): void;
  /** Sets what happens to a toast over `max`. */
  setOverflow(overflow: ToastOverflow): void;
  subscribe(listener: () => void): () => void;
  getSnapshot(): ToastQueueSnapshot;
}

/** @internal Exit transition length; a closing toast keeps its slot this long. */
export const EXIT_MS = 200;

/** @internal The effective duration: 5000 ms by default, `Infinity` while loading, with actions or a non-positive value. */
export function durationOf(t: ToastOptions): number {
  const d = t.duration ?? (t.loading || t.actions?.length ? Infinity : 5000);
  return d > 0 ? d : Infinity;
}

interface Timer {
  handle: unknown;
  /** Remaining ms. */
  left: number;
  /** When the running timer started, or -1 while stopped. */
  at: number;
}

/** An options object rather than a node: not an element, an iterable or a promise. */
const isOptions = (value: unknown): boolean => typeof value === 'object' && value !== null && !('$$typeof' in value) && !(Symbol.iterator in value) && !('then' in value);

/** Creates a toast queue. Call it in a client module or in an effect, never at render time. */
export function createToastQueue(options: ToastQueueOptions = {}): ToastQueue {
  const now = options.now ?? (() => Date.now());
  const set = options.setTimeout ?? ((cb: () => void, ms: number) => globalThis.setTimeout(cb, ms));
  const clear = options.clearTimeout ?? ((h: unknown) => globalThis.clearTimeout(h as number));
  let max = options.max ?? 5;
  let overflow = options.overflow ?? 'queue';
  let count = 0;
  let paused = 0;
  let toasts: ToastState[] = [];
  let snapshot: ToastQueueSnapshot = { toasts, visible: [], paused: false };
  const timers = new Map<string, Timer>();
  const listeners = new Set<() => void>();
  // The `closed` promises handed out by open(), settled once per id.
  const handles = new Map<string, { readonly closed: Promise<ToastCloseEvent>; readonly settle: (event: ToastCloseEvent) => void }>();
  const settle = (id: string, reason: ToastCloseReason): void => {
    handles.get(id)?.settle({ id, reason });
    handles.delete(id);
  };

  const start = (id: string, timer: Timer): void => {
    if (paused || timer.at >= 0 || !(timer.left < Infinity)) return;
    timer.at = now();
    timer.handle = set(() => close(id, 'timeout'), timer.left);
  };
  const stop = (timer: Timer): void => {
    if (timer.at < 0) return;
    clear(timer.handle);
    timer.left -= now() - timer.at;
    timer.at = -1;
  };
  const drop = (id: string): void => {
    const timer = timers.get(id);
    if (timer) stop(timer);
    timers.delete(id);
  };

  // Recomputes the snapshot, runs the timers of the visible toasts only (a
  // smaller `max` sends toasts back to waiting), calls onOpen of the newly
  // visible ones, then notifies.
  const emit = (): void => {
    const next = overflow === 'queue' ? toasts.slice(0, max) : toasts;
    const prev = snapshot.visible;
    const visible = next.length === prev.length && next.every((t, i) => t === prev[i]) ? prev : next;
    snapshot = { toasts, visible, paused: paused > 0 };
    const opened: ToastState[] = [];
    for (const [id, timer] of timers) if (!visible.some((t) => t.id === id)) stop(timer);
    for (const t of visible) {
      if (t.closing) continue;
      let timer = timers.get(t.id);
      if (!timer) {
        timer = { handle: undefined, left: durationOf(t), at: -1 };
        timers.set(t.id, timer);
        // An update of `duration` drops the timer of a toast that is already open.
        if (!prev.some((x) => x.id === t.id && !x.closing)) opened.push(t);
      }
      start(t.id, timer);
    }
    for (const listener of [...listeners]) listener();
    for (const t of opened) t.onOpen?.(t.id);
  };

  const close = (id: string, reason: ToastCloseReason): void => {
    const t = toasts.find((x) => x.id === id);
    if (!t || t.closing) return;
    if (!snapshot.visible.includes(t)) {
      // A waiting toast never opened: it leaves silently.
      drop(id);
      toasts = toasts.filter((x) => x !== t);
      emit();
      settle(id, reason);
      return;
    }
    let prevented = false;
    t.onBeforeClose?.({
      id,
      reason,
      get defaultPrevented() {
        return prevented;
      },
      preventDefault() {
        prevented = true;
      },
    });
    if (prevented) {
      // Kept: a timed-out toast stays until it is dismissed.
      if (reason === 'timeout') timers.set(id, { handle: undefined, left: Infinity, at: -1 });
      return;
    }
    drop(id);
    const closing: ToastState = { ...t, closing: true };
    toasts = toasts.map((x) => (x === t ? closing : x));
    set(() => {
      toasts = toasts.filter((x) => x !== closing);
      emit();
    }, EXIT_MS);
    emit();
    t.onClose?.({ id, reason });
    settle(id, reason);
  };

  // `overflow: 'dropOldest'`: closes the open toasts over `max`, oldest first.
  const trim = (): void => {
    if (overflow === 'queue') return;
    const open = toasts.filter((t) => !t.closing);
    for (const t of open.slice(0, Math.max(0, open.length - max))) close(t.id, 'overflow');
  };

  const queue: ToastQueue = {
    add(opts) {
      if (typeof document === 'undefined') {
        if (DEV) warnOnce('toast-server', 'queue.add() was called on the server; toasts are client-only and the call is ignored.');
        return '';
      }
      const id = opts.id ?? `t${++count}`;
      const old = toasts.find((x) => x.id === id);
      if (old && !old.closing) {
        toasts = toasts.map((x) => (x === old ? { ...opts, id, closing: false, run: old.run + 1 } : x));
        drop(id);
      } else {
        toasts = [...toasts.filter((x) => x !== old), { ...opts, id, closing: false, run: old ? old.run + 1 : 0 }];
      }
      emit();
      trim();
      return id;
    },
    open(opts) {
      // The promise exists before add(), whose onOpen may already close the toast.
      const id = typeof document === 'undefined' ? '' : (opts.id ?? `t${++count}`);
      let handle = handles.get(id);
      if (!handle) {
        let resolve!: (event: ToastCloseEvent) => void;
        handle = { closed: new Promise<ToastCloseEvent>((r) => (resolve = r)), settle: resolve };
        if (id) handles.set(id, handle);
        else resolve({ id, reason: 'programmatic' });
      }
      queue.add({ ...opts, id });
      return { id, closed: handle.closed, update: (next) => queue.update(id, next), dismiss: () => queue.dismiss(id) };
    },
    success: shorthand({ tone: 'success' }),
    info: shorthand({ tone: 'info' }),
    warning: shorthand({ tone: 'warning' }),
    error: shorthand({ tone: 'danger' }),
    loading: shorthand({ loading: true }),
    update(id, opts) {
      const t = toasts.find((x) => x.id === id);
      if (!t || t.closing) return;
      // Adding or removing actions changes the default duration too.
      const restart = 'duration' in opts || durationOf({ ...t, ...opts }) !== durationOf(t);
      const next: ToastState = { ...t, ...opts, id, closing: false, run: t.run + (restart ? 1 : 0) };
      toasts = toasts.map((x) => (x === t ? next : x));
      // A visible toast gets a fresh timer from emit().
      if (restart) drop(id);
      emit();
    },
    dismiss(id, reason = 'programmatic') {
      if (id !== undefined) return close(id, reason);
      const waiting = new Set(toasts.filter((t) => !snapshot.visible.includes(t)));
      for (const t of waiting) drop(t.id);
      toasts = toasts.filter((t) => !waiting.has(t));
      for (const t of waiting) settle(t.id, reason);
      for (const t of snapshot.visible) close(t.id, reason);
      emit();
    },
    pause() {
      if (paused++ === 0) for (const timer of timers.values()) stop(timer);
      emit();
    },
    resume() {
      if (paused === 0) return;
      // emit() starts the timers of the visible toasts again.
      paused--;
      emit();
    },
    setMax(n) {
      if (n === max) return;
      max = n;
      emit();
      trim();
    },
    setOverflow(next) {
      if (next === overflow) return;
      overflow = next;
      emit();
      trim();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
  };
  // Hoisted: the methods run after `queue` is assigned.
  function shorthand(base: ToastOptions): ToastShorthand {
    return (title, opts) => queue.open({ ...base, ...(isOptions(title) ? (title as ToastOptions) : { title: title as ReactNode }), ...opts });
  }
  return queue;
}

/**
 * The global toast queue: `toast.success('Saved')` from any client code. A
 * `Toaster` without a `queue` renders it. Call it in event handlers and
 * effects only: on the server every call is ignored.
 */
export const toast: ToastQueue = /* @__PURE__ */ createToastQueue();
