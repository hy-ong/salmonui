import { expectStylesheet } from '@salmonui/core/internal/dev';
// @salmonui/buttons/icon. Server-safe: no
// "use client", no hooks, no browser globals in this graph.
export { Icon } from './icon/Icon.js';
export type { IconProps } from './icon/Icon.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/buttons/icon', 'salmon-icon');
