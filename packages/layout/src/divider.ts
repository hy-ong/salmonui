import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/divider`: Divider. Server-safe: no 'use client' and no hooks in the graph.
export { Divider } from './divider/Divider.js';
export type { DividerPart, DividerProps, DividerVariant } from './divider/Divider.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/divider', 'salmon-divider');
