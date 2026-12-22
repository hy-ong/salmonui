'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/overlays/popconfirm`: a small confirmation next to its trigger.
// Render-safe: the trigger renders on the server; the panel mounts only while
// open. Composes the Popover and `Button` from `@salmonui/buttons/button`.
export { Popconfirm } from './popconfirm/Popconfirm.js';
export type { PopconfirmProps, PopconfirmOpenChangeEvent, PopconfirmOpenChangeReason } from './popconfirm/Popconfirm.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/overlays/popconfirm', 'salmon-popconfirm');
