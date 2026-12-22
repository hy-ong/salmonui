import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/grid`: Grid and Grid.Item, a layout grid for fields and cards.
// Server-safe: no 'use client' and no hooks in the graph.
export { Grid, GridItem } from './grid/Grid.js';
export type { GridProps, GridItemProps, GridGap } from './grid/Grid.js';
export type { Breakpoint, Responsive } from './internal/breakpoints.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/grid', 'salmon-grid');
