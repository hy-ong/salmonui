import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { FullConfig } from '@playwright/test';

// Global setup of SITE_MODE=dev: requests every dynamic route once, one after
// another, before the tests run in parallel.
//
// The first request of a dynamic route makes `next dev` add its static paths
// to `.next/dev/prerender-manifest.json` (next/dist/server/dev/
// next-dev-server.js, `getStaticPaths`). It overwrites the file in place, and
// every page render reads it uncached, so a page rendered during that write
// parses an empty or cut off file and answers 500 ("Unexpected end of JSON
// input"). Once every route is in the file nothing writes it again. A
// production build has no such write.

const app = fileURLToPath(new URL('../app/', import.meta.url));

/** One URL per dynamic route of `app/` (route groups left out of the key). */
const urls: Record<string, string> = {
  '/demo-styles/[file]': '/demo-styles/rich-text.css',
  '/demos/[category]': '/demos/calendars',
  '/demos/[category]/[id]': '/demos/calendars/calendar-basic',
  '/demos/data-grid/[id]': '/demos/data-grid/render-counts',
  '/docs/[category]': '/docs/calendars',
  '/docs/[category]/[slug]': '/docs/calendars/calendar',
  '/docs/data-grid/[slug]': '/docs/data-grid/columns',
  '/docs/reference/[pkg]': '/docs/reference/data-grid',
  '/docs/reference/[pkg]/[entry]': '/docs/reference/core/format',
  '/docs/reference/[pkg]/[entry]/[symbol]': '/docs/reference/calendars/calendar/toPlainTime',
  '/markdown/[...path]': '/docs/calendars.md',
  '/search/[file]': '/search/manifest.json',
};

function dynamicRoutes(): string[] {
  return (readdirSync(app, { recursive: true }) as string[])
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => file.includes('[') && /(^|\/)(page|route)\.tsx?$/.test(file))
    .map((file) => `/${file.split('/').slice(0, -1).filter((part) => !part.startsWith('(')).join('/')}`)
    .sort();
}

export default async function visitDynamicRoutes(config: FullConfig): Promise<void> {
  const base = config.projects[0]!.use.baseURL!;
  for (const route of dynamicRoutes()) {
    const url = urls[route];
    if (!url) throw new Error(`docs/site/tests/dev-routes.ts has no URL for the dynamic route ${route}`);
    const response = await fetch(new URL(url, base));
    await response.arrayBuffer();
    if (!response.ok) throw new Error(`${url} (${route}): HTTP ${response.status}`);
  }
}
