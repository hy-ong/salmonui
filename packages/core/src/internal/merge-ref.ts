// Refs shared between a component and its caller: the component keeps its own
// ref on the element and hands the element to the caller's `ref` prop too.
import { useCallback, type Ref } from 'react';

/**
 * Sets a callback or object ref and returns its detach: the cleanup the
 * callback returned (React 19), else the call or write with `null`. Return it
 * from the callback ref (or effect) that called this: React runs a returned
 * cleanup instead of calling the ref with `null`.
 */
export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): (() => void) | undefined {
  if (typeof ref === 'function') {
    const cleanup = ref(value);
    return typeof cleanup === 'function' ? cleanup : () => void ref(null);
  }
  if (!ref) return undefined;
  ref.current = value;
  return () => {
    ref.current = null;
  };
}

/**
 * The callback ref that sets the component's `own` ref (a `useRef` object) and
 * the caller's `ref`. It changes only with `ref`, so a render does not detach
 * and reattach the caller's ref.
 */
export function useMergedRef<T>(ref: Ref<T> | undefined, own?: { current: T | null }): (el: T | null) => () => void {
  return useCallback(
    (el: T | null) => {
      if (own) own.current = el;
      const detach = assignRef(ref, el);
      return () => {
        if (own) own.current = null;
        detach?.();
      };
    },
    [ref, own],
  );
}
