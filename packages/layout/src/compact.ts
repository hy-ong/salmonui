import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/compact`: Compact and Compact.Addon, fields and buttons joined into one control.
// Renders in Server Components; its client island reads `ConfigProvider`.
export { Compact, CompactAddon } from './compact/Compact.js';
export type { CompactProps, CompactAddonProps } from './compact/Compact.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/compact', 'salmon-compact');
