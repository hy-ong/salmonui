import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/result`: Result, the outcome of an operation or an error page.
// Render-safe and server-component friendly: no 'use client' on this entry;
// the only client code is the built-in title island (`result/Title.tsx`).
export { Result } from './result/Result.js';
export type { ResultPart, ResultProps, ResultStatus } from './result/Result.js';
export type { ResultLocaleText } from './result/text.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/result', 'salmon-result');
