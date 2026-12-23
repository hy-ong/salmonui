import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { getThemeHash } from '@salmonui/core/server';
// The theme stylesheet once, then the package stylesheet of every category
// the demos use, as an app that renders all of them would (each package's
// styles.css is its family stylesheets; a family stylesheet carries every
// family it renders, and the production minifier merges the modules several
// of them repeat). The rich-text and pdf-viewer stylesheets load only on
// pages with such a demo (lib/demo-styles.ts).
import '@salmonui/core/styles.css';
import '@salmonui/buttons/styles.css';
import '@salmonui/notifications/styles.css';
import '@salmonui/calendars/styles.css';
import '@salmonui/dropdowns/styles.css';
import '@salmonui/kanban/styles.css';
import '@salmonui/data-grid/styles.css';
import '@salmonui/overlays/styles.css';
import '@salmonui/layout/styles.css';
import '@salmonui/navigation/styles.css';
import '@salmonui/inputs/styles.css';
import '@salmonui/query-builder/styles.css';
import '@salmonui/charts/styles.css';
import '@salmonui/charts/viz-animations.css';
import '@salmonui/charts/viz-rtl.css';
import '@salmonui/chat/styles.css';
import '@salmonui/editors/styles.css';
import '@salmonui/pivot-table/styles.css';
import '@salmonui/scheduler/styles.css';
import '@salmonui/gantt/styles.css';
import { HydrationMarker } from '../components/HydrationMarker';
import { SiteTheme } from '../components/SiteTheme';
import { TopBar } from '../components/TopBar';
import { SITE_NAME } from '../lib/seo';
import { SITE_URL } from '../lib/site-url';
import { siteTheme } from '../lib/theme';
import './site.css';
import './docs-chrome.css';
import './code.css';
import './search.css';
// Route-specific styles load site-wide: a prefetched link to a route would
// otherwise inject a <link rel=preload as=style> for CSS the current page
// never uses. Classes are prefixed (.lp-*, .api-*).
import './marketing.css';
import './reference.css';

// Defaults only; every page sets its own title, description and canonical
// URL through pageMetadata() (lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
};

// The browser chrome color follows the page surface (`--salmon-surface-base`
// of the light and dark site theme).
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#100e0d' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-salmon-theme={getThemeHash(siteTheme)}>
      <body>
        {/* app/theme.css/route.ts; the precedence ThemeStyle uses, so the order in <head> is the same. */}
        <link rel="stylesheet" href="/theme.css" precedence="salmonui" />
        <SiteTheme themeHash={getThemeHash(siteTheme)}>
          <TopBar />
          {children}
        </SiteTheme>
        <HydrationMarker />
      </body>
    </html>
  );
}
