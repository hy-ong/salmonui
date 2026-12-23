'use client';

// Loading state of one <img>, shared by the thumbnail and the preview: the
// source, then `fallbackSrc` once when it fails, then the error state.

import { useLayoutEffect, useRef, useState, type ReactElement, type RefObject } from 'react';

export type ImageStatus = 'loading' | 'loaded' | 'error';

interface State {
  readonly src: string | undefined;
  readonly fallback: boolean;
  readonly status: ImageStatus;
}

export interface ImageLoad extends State {
  /** The URL to render: `src` or, after it failed, `fallbackSrc`. */
  readonly url: string | undefined;
  readonly ref: RefObject<HTMLImageElement | null>;
  readonly onLoad: () => void;
  readonly onError: () => void;
}

/** `pending`: a missing `src` is still to come, not a failure. */
export function useImageLoad(src: string | undefined, fallbackSrc: string | undefined, pending = false): ImageLoad {
  const [state, setState] = useState<State>({ src, fallback: false, status: 'loading' });
  // A new `src` starts over in the same render.
  const now: State = state.src === src ? state : { src, fallback: false, status: 'loading' };
  const url = now.fallback ? fallbackSrc : src;
  const ref = useRef<HTMLImageElement>(null);
  const onLoad = (): void => setState({ ...now, status: 'loaded' });
  const onError = (): void => setState(now.fallback || !fallbackSrc ? { ...now, status: 'error' } : { src, fallback: true, status: 'loading' });
  // An image that loaded or failed before hydration fired its event already.
  useLayoutEffect(() => {
    const img = ref.current;
    // An <img> without a URL is `complete`.
    if (!img?.complete || (pending && !url)) return;
    if (img.naturalWidth) onLoad();
    else onError();
    // Only for a new URL: later loads fire their events.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, pending]);
  return { ...now, url, ref, onLoad, onError };
}

/** The built-in failure content: an image glyph and the alternative text. */
export function BrokenImage({ alt }: { readonly alt: string | undefined }): ReactElement {
  return (
    <>
      <svg viewBox="0 0 16 16" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M2 3h12v10H2zM2 11l4-4 3 3 2-2 3 3M11 6h.01" />
      </svg>
      {alt ? <span className="salmon-image-fallback-text">{alt}</span> : null}
    </>
  );
}
