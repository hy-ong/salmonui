import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/section`: Section, a titled part of a page that is not a form.
// Server-safe: no 'use client' and no hooks in the graph.
export { Section } from './section/Section.js';
export type { SectionProps } from './section/Section.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/section', 'salmon-section');
