import { expect, test, type Page } from '@playwright/test';
import { DEV_URL } from './helpers.ts';

// Tour in the browser: arrow keys through the buttons, and the page scroll lock.
// Page: examples/vite-spa/tour.html.

const start = async (page: Page, query = ''): Promise<void> => {
  await page.goto(`${DEV_URL}tour.html${query}`);
  await page.locator('#start').click();
  await expect(page.getByRole('dialog', { name: 'Terms' })).toBeVisible();
};
const scrollY = (page: Page) => page.evaluate(() => window.scrollY);

test('the arrow keys press the buttons: preventDefault in onClick keeps the step', async ({ page }) => {
  await start(page);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('dialog', { name: 'Terms' })).toBeVisible();
  await page.locator('#accept').check();
  await page.locator('.salmon-tour').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('dialog', { name: 'Second' })).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('dialog', { name: 'Terms' })).toBeVisible();
});

test('the page does not scroll while the tour is open, the tour still scrolls to its target', async ({ page }) => {
  await start(page);
  await page.mouse.move(400, 500);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(300);
  expect(await scrollY(page)).toBe(0);
  await page.locator('#accept').check();
  await page.locator('.salmon-tour').focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scrollY(page)).toBeGreaterThan(1000);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
});

test('a touch move scrolls a box under the finger while it has room, never the page', async ({ page }) => {
  await start(page);
  const prevented = await page.locator('#box').evaluate((box) => {
    const send = (type: string, target: Element, clientY: number) =>
      !target.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: [new Touch({ identifier: 1, target, clientX: 20, clientY })] }));
    const move = (target: Element, by: number) => (send('touchstart', target, 100), send('touchmove', target, 100 + by));
    const inner = box.firstElementChild!;
    return { page: move(document.body, -30), forward: move(inner, -30), back: move(inner, 30) };
  });
  expect(prevented).toEqual({ page: true, forward: false, back: true });
});

test('lockScroll={false} lets the page scroll', async ({ page }) => {
  await start(page, '?free');
  await page.mouse.move(400, 500);
  await page.mouse.wheel(0, 400);
  await expect.poll(() => scrollY(page)).toBeGreaterThan(0);
});
