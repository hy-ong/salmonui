'use client';

// Image: an <img> with a placeholder while it loads, a fallback when it
// fails, and a button over it that opens the full-screen preview (a lazy
// chunk, `./preview.tsx`). The server HTML has the <img> over the
// placeholder, so the picture shows without JavaScript and never flashes.

import { use, useId, useLayoutEffect, useRef, type CSSProperties, type ImgHTMLAttributes, type ReactElement, type ReactNode, type Ref, type SyntheticEvent } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { ImageGroupContext, ImagePreviewGroup } from './group.js';
import { loadPreview, PreviewHost } from './host.js';
import { BrokenImage, useImageLoad } from './status.js';
import { IMAGE_DEFAULT_LOCALE_TEXT, type ImageLocaleText } from './text.js';
import type { ImagePreviewItem, ImagePreviewOptions } from './types.js';

export type ImagePart = 'image' | 'placeholder' | 'progress' | 'fallback' | 'cover';

/** A placeholder with a progress bar, for an image that is generated or downloaded by your code. */
export interface ImagePlaceholderProgress {
  /** 0 to 100. */
  readonly progress: number;
}

export interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height' | 'placeholder' | 'children'> {
  readonly src?: string | undefined;
  /** Alternative text; also the accessible name of the preview. */
  readonly alt?: string | undefined;
  /** Width of the frame: px as a number, or a CSS length. The image covers the frame. */
  readonly width?: number | string | undefined;
  readonly height?: number | string | undefined;
  /**
   * Shown behind the image while it loads: `true` for a shimmer, `{ progress }` for a bar
   * with a percentage from 0 to 100 (also before there is a `src`), or your own content (a blurred thumbnail).
   */
  readonly placeholder?: ReactNode | ImagePlaceholderProgress;
  /** Shown when the image (and `fallbackSrc`) cannot be loaded. Default an icon with `alt`. */
  readonly fallback?: ReactNode;
  /** Image loaded instead when `src` fails. */
  readonly fallbackSrc?: string | undefined;
  /** The full-screen preview: `false` turns it off, an object sets its options. Default true. */
  readonly preview?: boolean | ImagePreviewOptions | undefined;
  readonly localeText?: Partial<ImageLocaleText> | undefined;
  readonly classNames?: Partial<Record<ImagePart, string>> | undefined;
  readonly styles?: Partial<Record<ImagePart, CSSProperties>> | undefined;
  /** The `<img>` element. */
  readonly ref?: Ref<HTMLImageElement> | undefined;
}

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);
const isProgress = (placeholder: ImageProps['placeholder']): placeholder is ImagePlaceholderProgress => typeof placeholder === 'object' && placeholder !== null && 'progress' in placeholder;
const NO_OPTIONS: ImagePreviewOptions = {};

function LoadProgress({ value, label, className, style }: { readonly value: number; readonly label: string | undefined; readonly className: string; readonly style: CSSProperties | undefined }): ReactElement {
  const percent = Math.round(Math.min(100, Math.max(0, value)));
  return (
    <span className={className} style={style} role="progressbar" aria-label={label || undefined} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <span className="salmon-image-progress-track">
        <span className="salmon-image-progress-bar" style={{ inlineSize: `${percent}%` }} />
      </span>
      <span className="salmon-image-progress-value">{percent}%</span>
    </span>
  );
}

/**
 * Image (`.salmon-image`, `data-status="loading|loaded|error"`). `className`
 * and `style` reach the frame; the other attributes and `ref` the `<img>`.
 */
export function Image(props: ImageProps): ReactElement {
  const { src, alt, width, height, placeholder, fallback, fallbackSrc: ownFallbackSrc, preview = true, localeText, className, style, classNames, styles, ref, onLoad, onError, srcSet, sizes, crossOrigin, referrerPolicy, ...rest } = props;
  const group = use(ImageGroupContext);
  const text = { ...IMAGE_DEFAULT_LOCALE_TEXT, ...useLocaleText('image', localeText) };
  const fallbackSrc = ownFallbackSrc ?? group?.fallbackSrc;
  const load = useImageLoad(src, fallbackSrc, isProgress(placeholder));
  const { status } = load;
  const setRef = useMergedRef(ref, load.ref);

  const options = typeof preview === 'object' ? preview : NO_OPTIONS;
  const previewSrc = options.src ?? src;
  // The fallback image is no picture to look at closer; a separate preview source still is.
  const previewable = preview !== false && group?.enabled !== false && !!previewSrc && (options.src !== undefined || (status !== 'error' && !load.fallback));
  const [open, setOpen] = useControllableState<boolean>(options.open, options.defaultOpen ?? false, options.onOpenChange, 'Image preview open');
  // `srcSet` describes the thumbnail's picture, so a separate preview source goes without it.
  const own = options.src === undefined;
  const itemSrcSet = own ? srcSet : undefined;
  const item: ImagePreviewItem = { src: previewSrc ?? '', alt, crossOrigin, referrerPolicy, srcSet: itemSrcSet };

  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const register = group?.register;
  useLayoutEffect(
    () => (register && previewable && root.current ? register(id, { item, el: root.current }) : undefined),
    // `item` is rebuilt every render from these.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [register, previewable, id, previewSrc, alt, crossOrigin, referrerPolicy, itemSrcSet],
  );
  const preload = (): void => void loadPreview().catch(() => undefined);

  return (
    <>
      <span
        ref={root}
        className={cx('salmon-image', className)}
        style={width === undefined && height === undefined ? style : { width, height, ...style }}
        data-status={status}
        data-width={width === undefined ? undefined : ''}
        data-height={height === undefined ? undefined : ''}
      >
        {status === 'loading' && placeholder != null && placeholder !== false ? (
          <span
            className={cx('salmon-image-placeholder', classNames?.placeholder)}
            style={styles?.placeholder}
            data-shimmer={placeholder === true ? '' : undefined}
            aria-hidden={isProgress(placeholder) ? undefined : 'true'}
          >
            {isProgress(placeholder) ? <LoadProgress value={placeholder.progress} label={alt} className={cx('salmon-image-progress', classNames?.progress)} style={styles?.progress} /> : placeholder === true ? null : placeholder}
          </span>
        ) : null}
        <img
          {...rest}
          ref={setRef}
          // Before `src`, so the request is made with them.
          crossOrigin={crossOrigin}
          referrerPolicy={referrerPolicy}
          sizes={load.fallback ? undefined : sizes}
          srcSet={load.fallback ? undefined : srcSet}
          src={load.url}
          alt={alt ?? ''}
          hidden={status === 'error' || (isProgress(placeholder) && !load.url) || rest.hidden}
          className={cx('salmon-image-img', classNames?.image)}
          style={styles?.image}
          onLoad={(event: SyntheticEvent<HTMLImageElement>) => {
            load.onLoad();
            onLoad?.(event);
          }}
          onError={(event: SyntheticEvent<HTMLImageElement>) => {
            load.onError();
            onError?.(event);
          }}
        />
        {status === 'error' ? (
          <span className={cx('salmon-image-fallback', classNames?.fallback)} style={styles?.fallback} {...(alt ? { role: 'img', 'aria-label': alt } : null)}>
            {fallback === undefined ? <BrokenImage alt={alt} /> : fallback}
          </span>
        ) : null}
        {previewable ? (
          <button
            type="button"
            className={cx('salmon-image-cover', classNames?.cover)}
            style={styles?.cover}
            aria-haspopup="dialog"
            aria-label={alt ? `${text.preview}: ${alt}` : text.preview}
            onPointerEnter={preload}
            onFocus={preload}
            onClick={() => (group ? group.open(id) : setOpen(true))}
          >
            {options.cover === false ? null : (
              <span className="salmon-image-cover-label">
                {options.cover ?? (
                  <>
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8zM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    </svg>
                    <span className="salmon-image-cover-text">{text.preview}</span>
                  </>
                )}
              </span>
            )}
          </button>
        ) : null}
      </span>
      {open && !group && preview !== false && previewSrc ? <PreviewHost items={[item]} current={0} onClose={() => setOpen(false)} options={options} fallbackSrc={fallbackSrc} localeText={localeText} /> : null}
    </>
  );
}

Image.PreviewGroup = ImagePreviewGroup;
