// Focus return of an overlay's open effect (dialog host, focus scope, picker
// sheet) that survives React StrictMode.
//
// A layout effect cleanup cannot tell an unmount from StrictMode's simulated
// unmount and remount in development: both run the cleanup synchronously, and
// the remount runs the effect again in the same task. Returning focus in the
// cleanup sent focus from the overlay to its invoker and back on every
// StrictMode open, a blur that validates a form field (`aria-invalid` before
// any input). So the cleanup defers its work (close, return focus) to a
// microtask, and the effect running again in the same task takes it back and
// keeps the session (its element to return to). A remount with another `key`
// (a changed dependency) or a closed run settles it at once, as before.
// An unmount still returns focus: the microtask runs after React removed the
// overlay, with focus on the body.
//
// Only effects touch the pending set (never a render body), so a server
// render never reads or writes it.

interface Pending {
  /** The overlay element; disconnected once React removed it. */
  readonly node: Element;
  readonly key: readonly unknown[];
  readonly previous: HTMLElement | null;
  readonly run: () => void;
}

const pending = new Map<object, Pending>();

const same = (a: readonly unknown[], b: readonly unknown[]): boolean => a.length === b.length && a.every((v, i) => Object.is(v, b[i]));

/** Runs the deferred work of `owner` now, if any (its effect ran again closed or with other dependencies). */
export function settleFocusReturn(owner: object): void {
  const p = pending.get(owner);
  if (!p) return;
  pending.delete(owner);
  p.run();
}

/**
 * Starts an open session of `owner` (a stable object per hook instance, e.g. a
 * ref) and returns the element to return focus to: the one `owner` recorded when
 * its cleanup ran in this task with the same `key` (StrictMode's remount), else
 * the focused element. Pending returns of overlays React already removed (one
 * this overlay replaced in the same commit) run first, so this one records that
 * overlay's invoker, as when the cleanup returned focus at once.
 */
export function openFocusReturn(owner: object, key: readonly unknown[], doc: Document): HTMLElement | null {
  const own = pending.get(owner);
  if (own && same(own.key, key)) {
    pending.delete(owner);
    return own.previous;
  }
  settleFocusReturn(owner);
  for (const [other, p] of [...pending]) if (!p.node.isConnected) settleFocusReturn(other);
  return doc.activeElement as HTMLElement | null;
}

/** From the cleanup: `run` (close, return focus) at the next microtask, unless `owner` opens again first. */
export function closeFocusReturn(owner: object, node: Element, key: readonly unknown[], previous: HTMLElement | null, run: () => void): void {
  const p: Pending = { node, key, previous, run };
  pending.set(owner, p);
  queueMicrotask(() => {
    if (pending.get(owner) !== p) return;
    pending.delete(owner);
    run();
  });
}
