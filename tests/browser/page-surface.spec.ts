import { expect, test, type Page } from '@playwright/test';
import { DEV_URL } from './helpers.ts';

// Page surface: a page built only from Salmon UI components (the documented
// sign-in page, no application CSS) gets the theme's page background and text
// color, whatever the operating system scheme: the outermost ThemeProvider
// themes the document root and the core stylesheet paints the body. A nested
// ThemeProvider themes only its region.

type Scheme = 'light' | 'dark';

async function open(page: Page, system: Scheme, query: string): Promise<void> {
  await page.emulateMedia({ colorScheme: system });
  await page.goto(`${DEV_URL}page-surface.html?${query}`);
  await expect(page.locator('.salmon-card')).toBeVisible();
}

const rgb = (hex: string): string => {
  const n = parseInt(hex.trim().slice(1), 16);
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
};

/** A theme variable as resolved on an element (the outermost scope by default). */
const token = (page: Page, name: string, selector = '.salmon-theme-scope'): Promise<string> =>
  page.locator(selector).first().evaluate((el, n) => getComputedStyle(el).getPropertyValue(n), name).then(rgb);

/** The painted color of the page at a viewport point, from a screenshot (the canvas in the body margin). */
async function pixel(page: Page, x: number, y: number): Promise<string> {
  const png = (await page.screenshot({ clip: { x, y, width: 1, height: 1 }, scale: 'css' })).toString('base64');
  return page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const ctx = new OffscreenCanvas(1, 1).getContext('2d') as OffscreenCanvasRenderingContext2D;
    ctx.drawImage(bitmap, 0, 0);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return `rgb(${r}, ${g}, ${b})`;
  }, png);
}

for (const scheme of ['auto', 'light', 'dark'] as const) {
  for (const system of ['light', 'dark'] as const) {
    test(`theme ${scheme} on a ${system} system: the page is the theme's surface and text`, async ({ page }) => {
      await open(page, system, `scheme=${scheme}`);
      const expected = scheme === 'auto' ? system : scheme;
      const base = await token(page, '--salmon-surface-base');
      // The scope resolves the scheme the theme asks for (the light and dark bases differ).
      expect(await page.locator('.salmon-theme-scope').first().evaluate((el) => getComputedStyle(el).colorScheme)).toBe(expected);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe(expected);
      expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(base);
      expect(await page.evaluate(() => getComputedStyle(document.body).color)).toBe(await token(page, '--salmon-text-primary'));
      // The canvas (the body margin, overscroll) is the same color.
      expect(await pixel(page, 2, 2)).toBe(base);
    });
  }
}

test('a nested ThemeProvider themes only its region, not the page', async ({ page }) => {
  await open(page, 'light', 'scheme=light&nested=dark');
  const region = '[data-nested-region]';
  const nestedScope = page.locator(region).locator('xpath=..');
  expect(await nestedScope.evaluate((el) => getComputedStyle(el).colorScheme)).toBe('dark');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('light');
  const base = await token(page, '--salmon-surface-base');
  expect(base).not.toBe(await token(page, '--salmon-surface-base', region));
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(base);
  expect(await pixel(page, 2, 2)).toBe(base);
});
