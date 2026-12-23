import { defineConfig, devices } from '@playwright/test';
import { functionalWorkers, splitProjects } from '../../tooling/playwright/projects.mjs';

// Docs site suite: every demo and docs page server-renders, hydrates with zero
// console errors, warnings or hydration mismatches, and behaves as documented.
//
// SITE_MODE=production (default): `next start` over the output of `next
// build` (run `npm run docs:build` first).
// SITE_MODE=export: tooling/site/serve-static.mjs over docs/site/out/, the
// deployed artifact (run `npm run site:build` first); the demos use the
// in-browser demo backend, so no `/api/*` request may reach the server (it
// would 404).
// SITE_MODE=dev: `next dev`, only for what a development build reports: React
// and Salmon UI warnings, full hydration diffs (smoke.spec.ts) and the
// devtools hook. The other specs would only add the time `next dev` takes to
// compile a page on its first request.
const mode = process.env.SITE_MODE ?? 'production';
// Default 41800, not the `docs:dev` port 41760, so the suite runs while a
// developer server is up.
const port = Number(process.env.SITE_PORT ?? 41800);
// Projects and PW_WORKERS: the root playwright.config.ts.
// With `CI` set an HTML report is written as well.

// Specs that need one mode. Every other spec, including new ones, runs in
// production and export.
const devOnly = ['**/performance.spec.ts', '**/column-warnings.spec.ts'];
// `_headers` is applied by the static server only.
const exportOnly = ['**/export-headers.spec.ts'];
// Intercepts `/api/*` network requests, which the static export does not make.
const serverOnly = ['**/filter-status.spec.ts'];

const modes: Record<string, { command: string; specs: { testMatch?: string[]; testIgnore?: string[]; globalSetup?: string } }> = {
  production: { command: `npx next start --port ${port}`, specs: { testIgnore: [...devOnly, ...exportOnly] } },
  export: { command: `node ../../tooling/site/serve-static.mjs --port ${port}`, specs: { testIgnore: [...devOnly, ...serverOnly] } },
  dev: { command: `npx next dev --port ${port}`, specs: { testMatch: [...devOnly, '**/smoke.spec.ts'], globalSetup: './tests/dev-routes.ts' } },
};
const selected = modes[mode];
if (!selected) throw new Error(`Unknown SITE_MODE "${mode}" (expected production, export or dev)`);

export default defineConfig({
  testDir: 'tests',
  ...selected.specs,
  timeout: 120_000,
  workers: functionalWorkers(),
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: { baseURL: `http://localhost:${port}` },
  projects: splitProjects({ ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } }),
  webServer: {
    command: selected.command,
    url: `http://localhost:${port}/`,
    reuseExistingServer: false,
    timeout: 120_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
