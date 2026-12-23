import { createThemeCss } from '@salmonui/core/server';
import { siteTheme } from '../../lib/theme';

// The site theme (24 KB) as one cached file, linked by the root layout.
// `ThemeStyle` would inline it twice into each of the 4,600 pages: once as the
// style element and once in the RSC payload. Rendered once at build time.
export const dynamic = 'force-static';

export function GET(): Response {
  return new Response(createThemeCss(siteTheme), { headers: { 'content-type': 'text/css; charset=utf-8' } });
}
