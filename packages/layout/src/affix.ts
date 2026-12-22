'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/affix`: Affix. Render-safe: the server markup is the
// sticky element; layout is read only in effects.
export { Affix } from './affix/Affix.js';
export type { AffixProps, AffixScrollContainer, AffixStrategy } from './affix/Affix.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/affix', 'salmon-affix');
