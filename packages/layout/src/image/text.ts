// Text of the Image family (thumbnail and preview).

/** Strings of `Image` and its preview. */
export interface ImageLocaleText {
  /** The thumbnail's hover label, and the accessible name of a preview without `alt`. Default `"Preview"`. */
  readonly preview: string;
  readonly close: string;
  readonly previous: string;
  readonly next: string;
  readonly zoomIn: string;
  readonly zoomOut: string;
  readonly rotateLeft: string;
  readonly rotateRight: string;
  readonly flipHorizontal: string;
  readonly flipVertical: string;
  readonly reset: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly image?: Partial<ImageLocaleText> | undefined;
  }
}

/** The built-in English text. */
export const IMAGE_DEFAULT_LOCALE_TEXT: ImageLocaleText = /* @__PURE__ */ Object.freeze({
  preview: 'Preview',
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  rotateLeft: 'Rotate left',
  rotateRight: 'Rotate right',
  flipHorizontal: 'Flip horizontal',
  flipVertical: 'Flip vertical',
  reset: 'Reset',
});
