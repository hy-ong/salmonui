'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/navigation/anchor`: Anchor, in-page navigation that follows the scroll position.
// Render-safe: the server renders every link; the current one is found after mount.
export { Anchor, AnchorLink } from './anchor/Anchor.js';
export type { AnchorProps, AnchorLinkProps, AnchorItem, AnchorHistory, AnchorItemClickEvent, AnchorScrollContainer } from './anchor/Anchor.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/navigation/anchor', 'salmon-anchor');
