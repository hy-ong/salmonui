import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/border-beam`: BorderBeam. Server-safe: no 'use client' and no hooks in the graph.
export { BorderBeam } from './border-beam/BorderBeam.js';
export type { BorderBeamProps, BorderBeamItem, BorderBeamStop, BorderBeamColor } from './border-beam/BorderBeam.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/border-beam', 'salmon-border-beam');
