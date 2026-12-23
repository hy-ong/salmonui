import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/masonry`: Masonry and MasonryItem. Render-safe: the server render is a CSS grid with the same
// column count and gaps; items move to the shortest column after hydration.
export { Masonry, MasonryItem } from './masonry/Masonry.js';
export type { MasonryProps, MasonryItemProps, MasonryItemData, MasonryColumns, MasonryLayoutEntry, MasonryGap, MasonryPart } from './masonry/Masonry.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/masonry', 'salmon-masonry');
