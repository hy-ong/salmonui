// Package stylesheets that only some demos import (the site-wide package
// styles in app/layout.tsx leave them out). A demo module's own import
// loads with its chunk, which LazyDemo fetches only when the demo hydrates;
// the page that embeds the demo links the same stylesheet from
// `/demo-styles/<name>.css` (app/demo-styles/[file]/route.ts) so the server
// markup is styled from the first paint. Server-only.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { sitePaths, type DemoMeta } from './catalog.mjs';

/** `<name>` of `/demo-styles/<name>.css` -> the package and the `exports` key of the stylesheet a demo module imports. */
export const DEMO_STYLESHEETS: Readonly<Record<string, { pkg: string; subpath: string }>> = {
  'rich-text': { pkg: '@salmonui/rich-text', subpath: './styles.css' },
  'pdf-viewer': { pkg: '@salmonui/pdf-viewer', subpath: './styles.css' },
};

const specifierOf = ({ pkg, subpath }: { pkg: string; subpath: string }) => `${pkg}/${subpath.slice(2)}`;

/** The file of a demo stylesheet, read through the package's `exports` (the workspace links every package into node_modules). */
export function demoStylesheetFile(name: string): string | undefined {
  const entry = DEMO_STYLESHEETS[name];
  if (!entry) return undefined;
  const dir = join(sitePaths(process.cwd()).site, '..', '..', 'node_modules', ...entry.pkg.split('/'));
  const manifest = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as { exports?: Record<string, unknown> };
  const target = manifest.exports?.[entry.subpath];
  return typeof target === 'string' ? join(dir, target) : undefined;
}

const cache = new Map<string, string[]>();

/** Site paths of the demo stylesheets `demo`'s Demo.tsx imports. */
export function demoStylesheets(demo: Pick<DemoMeta, 'id' | 'folder'>): string[] {
  let hrefs = cache.get(demo.id);
  if (!hrefs) {
    let source = '';
    try {
      source = readFileSync(join(demo.folder, 'Demo.tsx'), 'utf8');
    } catch {
      // No Demo.tsx: docs:coverage reports it.
    }
    hrefs = Object.entries(DEMO_STYLESHEETS)
      .filter(([, entry]) => source.includes(`'${specifierOf(entry)}'`))
      .map(([name]) => `/demo-styles/${name}.css`);
    cache.set(demo.id, hrefs);
  }
  return hrefs;
}
