import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/container`: Container, the page content wrapper.
// Server-safe: no 'use client' and no hooks in the graph.
export { Container } from './container/Container.js';
export type { ContainerProps } from './container/Container.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/container', 'salmon-container');
