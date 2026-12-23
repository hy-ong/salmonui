import { expect, test } from '@playwright/test';

// SITE_MODE=export only: public/_headers is applied by the static server
// (site:serve) and by the host of the deployed site, not by `next start`.

test('the export serves the public/_headers security and cache headers', async ({ page }) => {
  const scripts: string[] = [];
  page.on('response', (response) => {
    if (new URL(response.url()).pathname.startsWith('/_next/static/')) scripts.push(response.headers()['cache-control'] ?? '');
  });
  const response = await page.goto('/docs');
  const headers = response!.headers();
  expect(headers['strict-transport-security']).toBe('max-age=31536000; includeSubDomains');
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  // localhost is not a pages.dev host, so the preview noindex rule does not apply.
  expect(headers['x-robots-tag']).toBeUndefined();
  await page.waitForLoadState('networkidle');
  expect(scripts.length).toBeGreaterThan(0);
  for (const value of scripts) expect(value).toBe('public, max-age=31536000, immutable');
});
