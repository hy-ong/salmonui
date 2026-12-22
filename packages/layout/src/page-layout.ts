import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/page-layout`: PageLayout with PageHeader, PageContent and PageFooter, the page frame without a sidebar.
// Server-safe: no 'use client' and no hooks in the graph.
export { PageLayout, PageHeader, PageContent, PageFooter } from './page-layout/PageLayout.js';
export type { PageLayoutProps, PageHeaderProps, PageContentProps, PageFooterProps } from './page-layout/PageLayout.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/page-layout', 'salmon-page-layout');
