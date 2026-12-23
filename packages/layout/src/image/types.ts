// Public types of the image preview, shared by Image, ImagePreviewGroup and the lazy preview chunk.

import type { CSSProperties, ImgHTMLAttributes, ReactElement, ReactNode } from 'react';
import type { ImageTransform } from './transform.js';

/** One image of a preview. */
export interface ImagePreviewItem extends Pick<ImgHTMLAttributes<HTMLImageElement>, 'alt' | 'crossOrigin' | 'referrerPolicy' | 'srcSet' | 'sizes'> {
  readonly src: string;
}

/** What changed the transform. */
export type ImagePreviewAction = 'zoomIn' | 'zoomOut' | 'rotateLeft' | 'rotateRight' | 'flipHorizontal' | 'flipVertical' | 'reset' | 'wheel' | 'pinch' | 'doubleClick' | 'move';

/** The commands of the preview, for a custom toolbar. */
export interface ImagePreviewActions {
  readonly zoomIn: () => void;
  readonly zoomOut: () => void;
  readonly rotateLeft: () => void;
  readonly rotateRight: () => void;
  readonly flipHorizontal: () => void;
  readonly flipVertical: () => void;
  readonly reset: () => void;
  readonly close: () => void;
  /** Shows another image of the group by index; out of range does nothing. */
  readonly goTo: (index: number) => void;
}

export interface ImagePreviewInfo {
  readonly image: ImagePreviewItem;
  /** Index of the image in its group; 0 for a single image. */
  readonly current: number;
  readonly total: number;
  /** The transform after the last completed action (not updated during a drag). */
  readonly transform: ImageTransform;
  readonly actions: ImagePreviewActions;
}

/** The built-in buttons, working and labelled, to arrange in a toolbar of your own. */
export interface ImagePreviewIcons extends Readonly<Record<'flipHorizontal' | 'flipVertical' | 'rotateLeft' | 'rotateRight' | 'zoomOut' | 'zoomIn' | 'reset' | 'close', ReactElement>> {
  /** Undefined for a single image. */
  readonly previous: ReactElement | undefined;
  readonly next: ReactElement | undefined;
}

export interface ImagePreviewToolbarInfo extends ImagePreviewInfo {
  readonly icons: ImagePreviewIcons;
}

/** `button` is every button; `close`, `previous` and `next` add to it. */
export type ImagePreviewPart = 'root' | 'stage' | 'image' | 'fallback' | 'button' | 'close' | 'previous' | 'next' | 'footer' | 'count' | 'toolbar';

/** Options of the full-screen view. */
export interface ImagePreviewViewOptions {
  /** Default `1` (fitted to the screen). */
  readonly minScale?: number | undefined;
  /** Default `50`. */
  readonly maxScale?: number | undefined;
  /** One zoom step multiplies or divides the scale by `1 + scaleStep`. Default `0.5`. */
  readonly scaleStep?: number | undefined;
  /** An image larger than the screen can be dragged. Default true. */
  readonly movable?: boolean | undefined;
  /** The wheel zooms at the pointer. Default true. */
  readonly wheel?: boolean | undefined;
  /** A press beside the image closes the preview; Escape always does. Default true. */
  readonly dismissible?: boolean | undefined;
  /** What covers the page behind the image. Default `'dim'`. */
  readonly backdrop?: 'dim' | 'blur' | 'none' | undefined;
  /** Replaces the close button's icon. */
  readonly closeIcon?: ReactNode;
  /** Replaces or wraps the toolbar (`toolbar` is the built-in one, `info.icons` its buttons). */
  readonly renderToolbar?: ((toolbar: ReactElement, info: ImagePreviewToolbarInfo) => ReactNode) | undefined;
  /** Replaces or wraps the image (`image` is the built-in, transformed `<img>`). */
  readonly renderImage?: ((image: ReactElement, info: ImagePreviewInfo) => ReactNode) | undefined;
  /** Extra class per part of the preview. */
  readonly classNames?: Partial<Record<ImagePreviewPart, string>> | undefined;
  /** Inline style per part of the preview. */
  readonly styles?: Partial<Record<ImagePreviewPart, CSSProperties>> | undefined;
  /** After every completed zoom, move, rotation or flip. */
  readonly onTransformChange?: ((transform: ImageTransform, action: ImagePreviewAction) => void) | undefined;
}

/** `preview` of an `Image`. */
export interface ImagePreviewOptions extends ImagePreviewViewOptions {
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  /** Another image for the preview, usually a larger one. Default the thumbnail's `src`. */
  readonly src?: string | undefined;
  /** Content of the label over the thumbnail on hover and focus; `false` shows none. Default an icon with the `preview` text. */
  readonly cover?: ReactNode;
}

/** `preview` of an `ImagePreviewGroup`. */
export interface ImagePreviewGroupOptions extends ImagePreviewViewOptions {
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  /** `info.current`: the index of the image shown. */
  readonly onOpenChange?: ((open: boolean, info: { readonly current: number }) => void) | undefined;
  /** Replaces the `2 / 5` counter; `position` counts from 1. */
  readonly renderCount?: ((position: number, total: number) => ReactNode) | undefined;
}
