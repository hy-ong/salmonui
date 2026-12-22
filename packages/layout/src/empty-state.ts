import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/empty-state`: EmptyState, a placeholder for an empty view.
// Render-safe and server-component friendly: no 'use client' on this entry;
// the only client code is the default text island (`empty-state/default-text.tsx`).
export { EmptyState } from './empty-state/EmptyState.js';
export type { EmptyStateProps, EmptyStateLocaleText } from './empty-state/EmptyState.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/empty-state', 'salmon-empty-state');
