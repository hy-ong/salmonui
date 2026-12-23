'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/overlays/app`: AppProvider, one element for the toast region and
// the dialog queue of an application. Needs the optional peer
// `@salmonui/notifications`; no other entry of the package loads it.
export { AppProvider } from './app/AppProvider.js';
export type { AppProviderProps } from './app/AppProvider.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/overlays/app', 'salmon-toast');
