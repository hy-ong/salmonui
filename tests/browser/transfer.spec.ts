import { expect, test, type Page } from '@playwright/test';
import { expectClean } from './axe.ts';
import { DEV_URL } from './helpers.ts';

// Transfer behaviour on examples/vite-spa/transfer.html.

async function open(page: Page, scenario: string) {
  await page.goto(`${DEV_URL}transfer.html?case=${scenario}`);
  const source = page.getByRole('group', { name: 'Available' });
  const target = page.getByRole('group', { name: 'Selected' });
  await expect(source).toBeVisible();
  return { source, target };
}

test.describe('Transfer', () => {
  test('moves checked items before the chosen ones, in data order, and back', async ({ page }) => {
    const { source, target } = await open(page, 'basic');
    await source.getByRole('option', { name: 'Date' }).click();
    await source.getByRole('option', { name: 'Apple' }).click();
    await page.getByRole('button', { name: 'Move to selected' }).click();
    await expect(page.getByTestId('value')).toHaveText('apple,date,grape');
    await expect(target.getByRole('option')).toHaveText(['Apple', 'Date', 'Grape']);
    await expect(page.getByRole('button', { name: 'Move to selected' })).toBeDisabled();
    await target.getByRole('option', { name: 'Date' }).click();
    await page.getByRole('button', { name: 'Move to available' }).click();
    await expect(page.getByTestId('value')).toHaveText('apple,grape');
    expect(await page.evaluate(() => window.__transferChanges.at(-1))).toMatchObject({ to: 'source', values: ['date'], source: 'pointer' });
  });

  test('select all checks only the enabled search results', async ({ page }) => {
    const { source } = await open(page, 'search');
    await source.getByRole('textbox', { name: 'Search' }).fill('rr');
    await expect(source.getByRole('option')).toHaveText(['Blueberry', 'Cherry']);
    await source.getByRole('checkbox', { name: 'Select all' }).check();
    await source.getByRole('textbox', { name: 'Search' }).fill('');
    await expect(source.getByRole('option', { selected: true })).toHaveText(['Blueberry']);
    await expect(source.getByText('1/7', { exact: true })).toBeVisible();
  });

  test('keeps the checks of other pages', async ({ page }) => {
    const { source } = await open(page, 'paged');
    await source.getByRole('option', { name: 'Apple' }).click();
    await source.getByRole('button', { name: 'Next page' }).click();
    await source.getByRole('option', { name: 'Date' }).click();
    await source.getByRole('button', { name: 'Previous page' }).click();
    await expect(source.getByRole('option', { selected: true })).toHaveText(['Apple']);
    await page.getByRole('button', { name: 'Move to selected' }).click();
    await expect(page.getByTestId('value')).toHaveText('apple,date,grape');
  });

  test('oneWay removes a row from the keyboard and keeps focus in the list', async ({ page }) => {
    const { target } = await open(page, 'oneway');
    await expect(page.getByRole('button', { name: 'Move to available' })).toHaveCount(0);
    await target.getByRole('button', { name: 'Remove Banana' }).press('Enter');
    await expect(page.getByTestId('value')).toHaveText('fig');
    await expect(target.getByRole('grid')).toBeFocused();
  });

  test('renderList: focus follows the items and stays after a removal; the lists stack in a narrow box', async ({ page }) => {
    const { source, target } = await open(page, 'custom');
    const box = async (group: typeof source) => (await group.boundingBox())!;
    expect((await box(target)).y).toBeGreaterThan((await box(source)).y + (await box(source)).height);
    await source.getByRole('checkbox', { name: 'Apple' }).check();
    await page.getByRole('button', { name: 'Move to selected' }).click();
    await expect(target.locator('.salmon-transfer-body')).toBeFocused();
    await target.getByRole('button', { name: 'Drop Fig' }).press('Enter');
    await expect(page.getByTestId('value')).toHaveText('apple,banana');
    await expect(target.locator('.salmon-transfer-body')).toBeFocused();
  });

  test('axe: zero violations with and without checks, and one-way', async ({ page }) => {
    const { source } = await open(page, 'search');
    await expectClean(page, 'transfer');
    await source.getByRole('option', { name: 'Apple' }).click();
    await expectClean(page, 'transfer checked');
    await open(page, 'oneway');
    await expectClean(page, 'transfer one-way');
  });
});
