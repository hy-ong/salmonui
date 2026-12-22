// The instance a component exposes on `ref`. No `#viz` import: the barcode entries use this module too.

import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react';

/**
 * Binds one instance to `ref` for the life of the component. `create` builds the members of the latest
 * render, and each member is read from it on access: with a new instance per render, a state setter as
 * `ref` would re-render forever.
 */
export function useStableHandle<T extends object>(ref: Ref<T> | undefined, create: () => T): void {
  const latest = useRef(create);
  useLayoutEffect(() => {
    latest.current = create;
  });
  useImperativeHandle(ref, () => {
    const handle = {} as T;
    for (const key in create()) Object.defineProperty(handle, key, { enumerable: true, get: () => latest.current()[key] });
    return handle;
  }, []);
}
