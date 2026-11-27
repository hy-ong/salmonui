import type { MetadataRoute } from 'next';
import { SITE_NAME } from '../lib/seo';

// The web app manifest (`/manifest.webmanifest`): name, colors and the
// square icons in public/. The browser-tab icons are the `icon.svg`,
// `icon.png`, `favicon.ico` and `apple-icon.png` files next to this one.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: 'React 19 component library docs: data grid, charts, scheduler, Gantt, pivot table, editors and more.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#c2410c',
    icons: [
      { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { src: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
  };
}
