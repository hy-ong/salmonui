import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/table`: Table, a native semantic table for form-style rows.
// Renders in Server Components; its client island reads `ConfigProvider`.
export { Table } from './table/Table.js';
export type { TableProps } from './table/Table.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/table', 'salmon-table');
