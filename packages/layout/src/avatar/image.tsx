'use client';

// Client island of the Avatar image: it is server-rendered
// over the initials and hidden on `error`. An error that fired before
// hydration is caught by the layout effect (`complete` with no natural
// size). `hidden` is a DOM write React never owns, so it is no hydration
// difference.

import { useLayoutEffect, useRef, type ImgHTMLAttributes, type ReactElement, type SyntheticEvent } from 'react';

export interface AvatarImageProps {
  readonly src?: string | undefined;
  readonly srcSet?: string | undefined;
  readonly sizes?: string | undefined;
  readonly crossOrigin?: ImgHTMLAttributes<HTMLImageElement>['crossOrigin'] | undefined;
  readonly draggable?: ImgHTMLAttributes<HTMLImageElement>['draggable'] | undefined;
  readonly onImageError?: (() => boolean | void) | undefined;
  readonly className: string;
}

export function AvatarImage(props: AvatarImageProps): ReactElement {
  const { src, srcSet, sizes, crossOrigin, draggable, onImageError, className } = props;
  const ref = useRef<HTMLImageElement>(null);
  // The answer for the failed source: the effect and `onError` may both see one failure.
  const failure = useRef<{ readonly source: string; readonly hide: boolean } | null>(null);
  const fail = (img: HTMLImageElement): void => {
    const source = JSON.stringify([src, srcSet]);
    if (failure.current?.source !== source) failure.current = { source, hide: onImageError?.() !== false };
    img.hidden = failure.current.hide;
  };
  useLayoutEffect(() => {
    const img = ref.current;
    if (img) {
      img.hidden = false;
      if (img.complete && img.naturalWidth === 0) fail(img);
    }
  }, [src, srcSet]);
  return (
    <img
      ref={ref}
      crossOrigin={crossOrigin}
      sizes={sizes}
      srcSet={srcSet}
      src={src}
      alt=""
      className={className}
      draggable={draggable}
      onError={(event: SyntheticEvent<HTMLImageElement>) => fail(event.currentTarget)}
    />
  );
}
