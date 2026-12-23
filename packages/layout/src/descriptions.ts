import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/descriptions`: Descriptions, label and value pairs of a record.
// Renders in Server Components; its client island reads `ConfigProvider`.
export { Descriptions } from './descriptions/Descriptions.js';
export type { DescriptionsProps, DescriptionsItem, DescriptionsPart, DescriptionsBreakpoint, DescriptionsResponsive } from './descriptions/Descriptions.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/descriptions', 'salmon-descriptions');
