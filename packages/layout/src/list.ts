import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/list`: List, ListItem and ListItemMeta, the display list. Renders in Server Components; its client islands read `ConfigProvider`.
export { List, ListItem, ListItemMeta } from './list/List.js';
export type { ListProps, ListItemProps, ListItemMetaProps } from './list/List.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/list', 'salmon-list');
