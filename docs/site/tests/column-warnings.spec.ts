import { expect, test } from '@playwright/test';
import { demosSettled } from './hydrated';

// SITE_MODE=dev only: production builds report no development warnings.

test('column-api: a generated column id is reported through onWarning', async ({ page }) => {
  await page.goto('/demos/data-grid/column-api');
  await page.waitForFunction(demosSettled);
  await page.getByRole('button', { name: 'Read columns' }).click();
  await expect(page.locator('[data-demo="summary"]')).toContainText('column-id-generated');
});
