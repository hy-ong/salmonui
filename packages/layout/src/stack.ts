import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/stack`: Stack and Stack.Item, a column or row with a gap.
// Server-safe: no 'use client' and no hooks in the graph.
export { Stack, StackItem } from './stack/Stack.js';
export type { StackProps, StackRenderProps, StackItemProps, StackGap } from './stack/Stack.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/stack', 'salmon-stack');
