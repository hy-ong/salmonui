import { createRequire } from 'node:module';
import { expect, test, type Page } from '@playwright/test';
import { collectProblems, DEV_URL } from './helpers.ts';

// Cascader behaviour and axe. Page: examples/vite-spa/cascader.html.

const require = createRequire(import.meta.url);
const AXE = require.resolve('axe-core/axe.min.js');
const URL = `${DEV_URL}cascader.html`;

const trigger = (page: Page, name: string) => page.locator(`#cs-${name} button[role="combobox"]`);
const popup = (page: Page) => page.locator('.salmon-cascader-popup');
const row = (page: Page, label: string) => popup(page).getByRole('treeitem', { name: label, exact: true });
const values = (page: Page, name: string) => page.evaluate((n) => (window as unknown as { __events: unknown[][] }).__events.filter((e) => e[0] === n).map((e) => e[1]), name);

async function load(page: Page, query = ''): Promise<string[]> {
  const problems = collectProblems(page);
  await page.goto(`${URL}${query}`);
  await expect(trigger(page, 'single')).toBeVisible();
  return problems;
}

async function openBy(page: Page, name: string): Promise<void> {
  await trigger(page, name).click();
  await expect(popup(page).getByRole('treeitem').first()).toBeVisible();
}

test.describe('Cascader', () => {
  test('clicking through the columns picks a leaf', async ({ page }) => {
    const problems = await load(page);
    await openBy(page, 'single');
    await row(page, 'Fruit').click();
    await row(page, 'Citrus').click();
    await row(page, 'Lime').click();
    await expect(popup(page)).toHaveCount(0);
    await expect(trigger(page, 'single')).toHaveText('Fruit / Citrus / Lime');
    expect(await values(page, 'single')).toEqual([['fruit', 'citrus', 'lime']]);
    await expect(page.locator('#cs-single select')).toHaveValue('["fruit","citrus","lime"]');
    expect(problems).toEqual([]);
  });

  test('maxVisibleValues="responsive" without a set width follows its container both ways', async ({ page }) => {
    await load(page);
    const chips = page.locator('#cs-fit .salmon-cascader-chip');
    const resize = (width: string) => page.locator('#cs-fit > div').evaluate((el, w) => void (el.style.inlineSize = w), width);
    await expect(page.locator('#cs-fit .salmon-cascader-more')).toBeVisible();
    expect(await chips.count()).toBeLessThan(3);
    await resize('640px');
    await expect(chips).toHaveCount(3);
    await expect(page.locator('#cs-fit .salmon-cascader-more')).toHaveCount(0);
    await resize('220px');
    await expect(page.locator('#cs-fit .salmon-cascader-more')).toBeVisible();
  });

  test('keyboard selection', async ({ page }) => {
    await load(page);
    await trigger(page, 'single').focus();
    await page.keyboard.press('ArrowDown');
    await expect(row(page, 'Fruit')).toHaveAttribute('data-active', '');
    await page.keyboard.press('ArrowRight');
    await expect(row(page, 'Apple')).toHaveAttribute('data-active', '');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    await expect(popup(page)).toHaveCount(0);
    expect(await values(page, 'single')).toEqual([['fruit', 'citrus', 'lemon']]);
  });

  test('changeOnSelect commits a parent and stays open', async ({ page }) => {
    await load(page);
    await openBy(page, 'any');
    await row(page, 'Fruit').click();
    await expect(popup(page)).toBeVisible();
    await expect(row(page, 'Apple')).toBeVisible();
    expect(await values(page, 'any')).toEqual([['fruit']]);
    await row(page, 'Fruit').dblclick();
    await expect(popup(page)).toHaveCount(0);
  });

  test('multiple: tri-state checks, the value holds the topmost checked node', async ({ page }) => {
    await load(page);
    await openBy(page, 'multi');
    await row(page, 'Fruit').click();
    await row(page, 'Apple').click();
    await expect(row(page, 'Fruit')).toHaveAttribute('aria-checked', 'mixed');
    await row(page, 'Citrus').locator('[data-part="checkbox"]').click();
    await expect(row(page, 'Fruit')).toHaveAttribute('aria-checked', 'true');
    expect((await values(page, 'multi')).at(-1)).toEqual([['fruit']]);
  });

  test('a chip removes its path without opening the popup; Page Down and Page Up move within the column', async ({ page }) => {
    await load(page);
    await openBy(page, 'multi');
    await page.keyboard.press('PageDown');
    await expect(row(page, 'Nuts')).toHaveAttribute('data-active', '');
    await page.keyboard.press('Enter');
    await page.keyboard.press('PageUp');
    await expect(row(page, 'Fruit')).toHaveAttribute('data-active', '');
    await page.keyboard.press('Space');
    expect((await values(page, 'multi')).at(-1)).toEqual([['fruit'], ['nuts']]);
    await page.keyboard.press('Escape');
    await trigger(page, 'multi').locator('.salmon-cascader-chip-remove').first().click();
    expect((await values(page, 'multi')).at(-1)).toEqual([['nuts']]);
    await expect(popup(page)).toHaveCount(0);
  });

  test('search lists matching paths and picks one', async ({ page }) => {
    await load(page);
    await openBy(page, 'search');
    await page.keyboard.type('lem');
    await expect(popup(page).getByRole('treeitem')).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(popup(page)).toHaveCount(0);
    expect(await values(page, 'search')).toEqual([['fruit', 'citrus', 'lemon']]);
  });

  test('a failed load offers Retry', async ({ page }) => {
    await load(page);
    await openBy(page, 'lazy');
    const share = popup(page).getByRole('treeitem').first();
    await share.click();
    await share.locator('[data-part="retry"]').click();
    await row(page, 'Report').click();
    await expect(trigger(page, 'lazy')).toHaveText('Share / Report');
  });

  test('arrow keys mirror in RTL', async ({ page }) => {
    await load(page, '?dir=rtl');
    await trigger(page, 'single').focus();
    await page.keyboard.press('ArrowDown');
    // The popup loads on first open: the next key needs its active node.
    await expect(row(page, 'Fruit')).toHaveAttribute('data-active', '');
    await page.keyboard.press('ArrowLeft');
    await expect(row(page, 'Apple')).toHaveAttribute('data-active', '');
    await page.keyboard.press('ArrowRight');
    await expect(row(page, 'Fruit')).toHaveAttribute('data-active', '');
  });

  test('CascaderPanel holds focus and takes the same keys', async ({ page }) => {
    await load(page);
    const panel = page.locator('#cs-panel [role="tree"]');
    await panel.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    expect(await values(page, 'panel')).toEqual([['fruit', 'apple']]);
    await expect(panel).toHaveAttribute('aria-activedescendant', /.+/);
  });

  test('axe: no violations closed and open', async ({ page }) => {
    await load(page);
    const run = async (): Promise<string[]> => {
      if (!(await page.evaluate(() => 'axe' in window))) await page.addScriptTag({ path: AXE });
      return page.evaluate(async () => {
        const axe = (window as unknown as { axe: { run(ctx: unknown, opts: unknown): Promise<{ violations: { id: string }[] }> } }).axe;
        const include = [...document.querySelectorAll('.salmon-cascader, .salmon-cascader-panel, .salmon-dropdown-popup')].map((el) => [el]);
        const result = await axe.run({ include }, { resultTypes: ['violations'], rules: { region: { enabled: false } } });
        return result.violations.map((v) => v.id);
      });
    };
    expect(await run()).toEqual([]);
    await openBy(page, 'multi');
    await row(page, 'Fruit').click();
    expect(await run()).toEqual([]);
  });
});
