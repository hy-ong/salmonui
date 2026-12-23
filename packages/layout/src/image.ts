import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/image`: Image and ImagePreviewGroup. The full-screen preview
// (`image/preview.tsx`) is a lazy chunk, loaded when a preview opens or its thumbnail is hovered or focused.
export { Image } from './image/Image.js';
export { ImagePreviewGroup } from './image/group.js';
export type { ImageProps, ImagePart, ImagePlaceholderProgress } from './image/Image.js';
export type { ImagePreviewGroupProps } from './image/group.js';
export type { ImageLocaleText } from './image/text.js';
export type { ImageTransform } from './image/transform.js';
export type {
  ImagePreviewAction,
  ImagePreviewActions,
  ImagePreviewGroupOptions,
  ImagePreviewIcons,
  ImagePreviewInfo,
  ImagePreviewItem,
  ImagePreviewOptions,
  ImagePreviewPart,
  ImagePreviewToolbarInfo,
  ImagePreviewViewOptions,
} from './image/types.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/image', 'salmon-image');
