import { expect, test, type Locator, type Page } from '@playwright/test';
import { collectProblems, DEV_URL, openGrid, trackModules, waitForModule } from './helpers.ts';

// The Excel filter panel (sort items, Clear filter, the conditions submenu and
// the custom filter dialog), the filtered header button, the panel without a
// value list (a remote source without facets) and the filter row's clear button.

const SMALL = `${DEV_URL}?rows=2000&cols=10`;
const header = (page: Page, id: string) => page.locator(`.salmon-data-grid-header-cell[data-column-id="${id}"]`);
const filterButton = (page: Page, id: string) => header(page, id).locator('.salmon-data-grid-filter-button');
type Filter = { columnId: string; operator: string; value: unknown; predicate?: string; matchCase?: boolean };
const filters = (page: Page) => page.evaluate(() => JSON.parse(JSON.stringify(window.__gridApi.engine.getSnapshot().query.filters)) as Filter[]);
const sorting = (page: Page) => page.evaluate(() => JSON.parse(JSON.stringify(window.__gridApi.engine.getSnapshot().query.sorting)) as { columnId: string; direction: string }[]);
const viewValues = (page: Page, field: string) => page.evaluate((f) => (window.__gridApi.getViewRows() as Record<string, unknown>[]).map((r) => r[f]), field);

test.describe('Excel filter panel', () => {
  test('sort items sort the column and mark the current direction; Clear filter is disabled until the column is filtered', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, `${SMALL}&qfilter=excel&qsort`);
    await filterButton(page, 's1').click();
    const dialog = page.getByRole('dialog', { name: 'Filter Text 1' });
    const menu = dialog.getByRole('menu');
    // Text column: A to Z / Z to A, then Clear filter and the Text filters submenu.
    await expect(menu.locator('[role^="menuitem"]')).toHaveText(['Sort A to Z', 'Sort Z to A', 'Clear filter', 'Text filters']);
    await expect(menu.getByRole('menuitem', { name: 'Clear filter' })).toHaveAttribute('aria-disabled', 'true');
    await menu.getByRole('menuitemradio', { name: 'Sort A to Z' }).click();
    await expect(dialog).toHaveCount(0);
    expect(await sorting(page)).toEqual([{ columnId: 's1', direction: 'asc' }]);
    // The current direction is checked when the panel opens again.
    await filterButton(page, 's1').click();
    await expect(menu.getByRole('menuitemradio', { name: 'Sort A to Z' })).toHaveAttribute('aria-checked', 'true');
    await expect(menu.getByRole('menuitemradio', { name: 'Sort Z to A' })).toHaveAttribute('aria-checked', 'false');
    // Number columns name their order by size.
    await page.keyboard.press('Escape');
    await filterButton(page, 'n4').click();
    await expect(page.getByRole('dialog', { name: 'Filter Number 4' }).getByRole('menu').locator('[role^="menuitem"]')).toHaveText([
      'Sort smallest to largest',
      'Sort largest to smallest',
      'Clear filter',
      'Number filters',
    ]);
    await page.keyboard.press('Escape');
    // A checklist filter enables Clear filter, which removes it.
    await filterButton(page, 's1').click();
    await dialog.locator('.salmon-data-grid-facet-list__option').first().click();
    await dialog.getByRole('button', { name: 'OK' }).click();
    await expect.poll(async () => (await filters(page)).length).toBe(1);
    await filterButton(page, 's1').click();
    const clear = menu.getByRole('menuitem', { name: 'Clear filter' });
    await expect(clear).not.toHaveAttribute('aria-disabled', 'true');
    await clear.click();
    await expect(dialog).toHaveCount(0);
    expect(await filters(page)).toEqual([]);
    expect(problems).toEqual([]);
  });

  test('the conditions submenu opens the custom filter dialog, which applies two conditions with Match case', async ({ page }) => {
    const problems = collectProblems(page);
    const events: string[] = [];
    await page.exposeFunction('__logFilterMenu', (e: string) => events.push(e));
    await openGrid(page, `${SMALL}&qfilter=excel&qsort`);
    await page.evaluate(() =>
      (window as unknown as { __setExtra(x: unknown): void }).__setExtra({
        onBeforeFilterMenuOpen: (e: { dialog: string }) => (window as unknown as { __logFilterMenu(s: string): void }).__logFilterMenu(`before:${e.dialog}`),
        onFilterMenuOpen: (e: { dialog: string }) => (window as unknown as { __logFilterMenu(s: string): void }).__logFilterMenu(`open:${e.dialog}`),
      }),
    );
    // Keyboard: Alt+ArrowDown opens the panel; Shift+Tab reaches the menu from the search box.
    await page.evaluate(() => window.__gridApi.focusHeader('s1'));
    await page.keyboard.press('Alt+ArrowDown');
    const panel = page.getByRole('dialog', { name: 'Filter Text 1' });
    await expect(panel.getByRole('searchbox')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(panel.getByRole('menuitemradio', { name: 'Sort A to Z' })).toBeFocused();
    await page.keyboard.press('End');
    const conditions = panel.getByRole('menuitem', { name: 'Text filters' });
    await expect(conditions).toBeFocused();
    await page.keyboard.press('ArrowRight');
    const submenu = page.getByRole('menu', { name: 'Text filters' });
    await expect(submenu).toBeVisible();
    await expect(conditions).toHaveAttribute('aria-expanded', 'true');
    await expect(submenu.getByRole('menuitem').first()).toBeFocused();
    // ArrowLeft closes the submenu and returns to its item.
    await page.keyboard.press('ArrowLeft');
    await expect(submenu).toHaveCount(0);
    await expect(conditions).toBeFocused();
    await page.keyboard.press('Enter');
    await submenu.getByRole('menuitem', { name: 'Starts with…' }).click();
    const dialog = page.getByRole('dialog', { name: 'Custom filter' });
    await expect(dialog).toBeVisible();
    await expect(panel).toHaveCount(0);
    await expect(dialog.getByText('Show rows where:')).toBeVisible();
    await expect(dialog.getByRole('combobox', { name: 'Operator', exact: true })).toHaveValue('startsWith');
    const value = dialog.getByRole('textbox', { name: 'Value', exact: true });
    await expect(value).toBeFocused();
    await expect(value).toHaveAttribute('placeholder', 'Enter value');
    await value.fill('word-1');
    await dialog.getByRole('radio', { name: 'Or' }).check();
    await dialog.getByRole('checkbox', { name: 'Match case' }).check();
    await dialog.getByRole('combobox', { name: 'Operator 2' }).selectOption('endsWith');
    await dialog.getByRole('textbox', { name: 'Value 2' }).fill('7');
    await dialog.getByRole('button', { name: 'OK' }).click();
    await expect(dialog).toHaveCount(0);
    expect(await filters(page)).toEqual([
      expect.objectContaining({ columnId: 's1', operator: 'startsWith', value: 'word-1', matchCase: true }),
      expect.objectContaining({ columnId: 's1', operator: 'endsWith', value: '7', predicate: 'or', matchCase: true }),
    ]);
    await expect.poll(async () => (await viewValues(page, 's1')).every((v) => String(v).startsWith('word-1') || String(v).endsWith('7'))).toBe(true);
    // The applied custom condition checks the Custom filter item (two conditions).
    await filterButton(page, 's1').click();
    await panel.getByRole('menuitem', { name: 'Text filters' }).click();
    await expect(submenu.getByRole('menuitemcheckbox', { name: 'Custom filter…' })).toHaveAttribute('aria-checked', 'true');
    expect(events).toEqual(['before:menu', 'open:menu', 'before:custom', 'open:custom', 'before:menu', 'open:menu']);
    expect(problems).toEqual([]);
  });

  test('a date column edits its custom condition with the grid date editor', async ({ page }) => {
    const problems = collectProblems(page);
    trackModules(page);
    await openGrid(page, `${SMALL}&qfilter=excel`);
    await filterButton(page, 'd7').click();
    const panel = page.getByRole('dialog', { name: 'Filter Date 7' });
    await panel.getByRole('menuitem', { name: 'Date filters' }).click();
    await waitForModule(page, /date-picker/);
    await page.getByRole('menu', { name: 'Date filters' }).getByRole('menuitem', { name: 'Greater than or equal…' }).click();
    const dialog = page.getByRole('dialog', { name: 'Custom filter' });
    await expect(dialog.getByRole('button', { name: 'Choose a date' })).toHaveCount(2);
    await dialog.getByRole('textbox', { name: 'Value', exact: true }).fill('12/1/2025');
    await dialog.getByRole('button', { name: 'OK' }).click();
    expect(await filters(page)).toEqual([expect.objectContaining({ columnId: 'd7', operator: 'greaterThanOrEqual', value: '2025-12-01' })]);
    expect(problems).toEqual([]);
  });

  test('a filtered column shows the filled funnel with a dot, not only another color', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, `${SMALL}&qfilter=excel`);
    const button = filterButton(page, 's1');
    const glyph = () => button.evaluate((el) => getComputedStyle(el, '::before').maskImage);
    const idle = await glyph();
    await expect(button).not.toHaveAttribute('data-active');
    await page.evaluate(() => window.__gridApi.filterColumn('s1', 'contains', 'word'));
    await expect(button).toHaveAttribute('data-active', '');
    const active = await glyph();
    expect(active).not.toBe(idle);
    expect(active).toContain('circle');
    expect(problems).toEqual([]);
  });

  test('a remote source without facets shows no value list; sort, Clear filter and the custom filter still work', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, `${DEV_URL}remote.html?rows=2000&filter=excel&nofacets`);
    await page.locator('.salmon-data-grid-header-cell[data-column-id="name"] .salmon-data-grid-filter-button').click();
    const panel = page.getByRole('dialog', { name: 'Filter Name' });
    await expect(panel.getByText('The list of values is not available')).toBeVisible();
    await expect(panel.getByRole('searchbox')).toHaveCount(0);
    await expect(panel.getByRole('checkbox', { name: 'Select all' })).toHaveCount(0);
    await expect(panel.getByRole('listbox')).toHaveCount(0);
    await expect(panel.getByRole('button', { name: 'OK' })).toHaveCount(0);
    // Focus starts on the menu, which works over the remote source.
    await expect(panel.getByRole('menuitemradio', { name: 'Sort A to Z' })).toBeFocused();
    await panel.getByRole('menuitem', { name: 'Text filters' }).click();
    await page.getByRole('menu', { name: 'Text filters' }).getByRole('menuitem', { name: 'Contains…' }).click();
    const dialog = page.getByRole('dialog', { name: 'Custom filter' });
    await dialog.getByRole('textbox', { name: 'Value', exact: true }).fill('Customer 12');
    await dialog.getByRole('button', { name: 'OK' }).click();
    await expect.poll(async () => (await viewValues(page, 'name')).every((v) => String(v).includes('Customer 12'))).toBe(true);
    expect((await viewValues(page, 'name')).length).toBeGreaterThan(0);
    expect(problems).toEqual([]);
  });
});

test.describe('Excel filter on code columns and short viewports', () => {
  const REMOTE = `${DEV_URL}remote.html?rows=2000&filter=excel&codes`;
  const CITY_LABELS = ['Reims (FR)', 'Lyon (FR)', 'Bern (CH)', 'Graz (AT)', 'Porto (PT)', 'Turin (IT)', 'Ghent (BE)'];
  const openCustom = async (page: Page, columnId: string, name: string) => {
    await page.locator(`.salmon-data-grid-header-cell[data-column-id="${columnId}"] .salmon-data-grid-filter-button`).click();
    await page.getByRole('dialog', { name: `Filter ${name}` }).getByRole('menuitem', { name: 'Text filters' }).click();
    await page.getByRole('menu', { name: 'Text filters' }).getByRole('menuitem', { name: 'Equal…', exact: true }).click();
    return page.getByRole('dialog', { name: 'Custom filter' });
  };

  test('Match case shows only while a condition types its value, and a code condition is sent without it', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, `${DEV_URL}?rows=400&cols=6&lookup&qfilter=excel`);
    const dialog = await openCustom(page, 's2', 'Status');
    const matchCase = dialog.getByRole('checkbox', { name: 'Match case' });
    // The first condition picks a code, the second still types text (Contains): the box stays.
    await expect(dialog.getByRole('combobox', { name: 'Value', exact: true })).toBeVisible();
    await dialog.getByRole('combobox', { name: 'Operator 2' }).selectOption('contains');
    await expect(matchCase).toBeVisible();
    // Both conditions pick codes: nothing is typed, so there is no case to match.
    await dialog.getByRole('combobox', { name: 'Operator 2' }).selectOption('equal');
    await expect(matchCase).toHaveCount(0);
    await dialog.getByRole('combobox', { name: 'Value', exact: true }).selectOption({ label: 'Closed' });
    await dialog.getByRole('button', { name: 'OK' }).click();
    const applied = await filters(page);
    expect(applied).toEqual([expect.objectContaining({ columnId: 's2', operator: 'equal', value: 'Closed' })]);
    expect(applied[0]).not.toHaveProperty('matchCase');
    expect(problems).toEqual([]);
  });

  test('a code column lists its declared values, not the rows the other filters leave or a facet answer', async ({ page }) => {
    const problems = collectProblems(page);
    const cityOptions = (dialog: Locator) => dialog.getByRole('combobox', { name: 'Value', exact: true }).locator('option').allTextContents();
    // Another column filters every row out: the remote facet of City would be empty.
    await openGrid(page, REMOTE);
    await page.evaluate(() => window.__gridApi.filterColumn('name', 'equal', 'nobody'));
    await expect.poll(async () => (await viewValues(page, 'name')).length).toBe(0);
    let dialog = await openCustom(page, 'city', 'City');
    await expect.poll(() => cityOptions(dialog)).toEqual(['Enter value', ...CITY_LABELS]);
    await dialog.getByRole('combobox', { name: 'Value', exact: true }).selectOption({ label: 'Lyon (FR)' });
    await dialog.getByRole('button', { name: 'OK' }).click();
    await expect.poll(async () => (await filters(page)).find((f) => f.columnId === 'city')).toEqual(expect.objectContaining({ operator: 'equal', value: 'Lyon' }));
    // A source without facets: the same values, not a text box.
    await openGrid(page, `${REMOTE}&nofacets`);
    dialog = await openCustom(page, 'city', 'City');
    await expect.poll(() => cityOptions(dialog)).toEqual(['Enter value', ...CITY_LABELS]);
    expect(problems).toEqual([]);
  });

  test('a short viewport keeps the panel below its header with a shorter value list and the buttons in view', async ({ page }) => {
    const problems = collectProblems(page);
    await page.setViewportSize({ width: 1280, height: 420 });
    await openGrid(page, `${SMALL}&qfilter=excel&qsort`);
    await filterButton(page, 's1').click();
    const panel = page.getByRole('dialog', { name: 'Filter Text 1' });
    const list = panel.getByRole('listbox');
    await expect(list.locator('.salmon-data-grid-facet-list__option').first()).toBeVisible();
    const head = (await header(page, 's1').boundingBox())!;
    const box = (await panel.boundingBox())!;
    // Below the header, never over it, and inside the viewport.
    expect(box.y).toBeGreaterThanOrEqual(head.y + head.height);
    expect(box.y + box.height).toBeLessThanOrEqual(420 - 8 + 0.5);
    // The list gave up height and scrolls inside; OK and Cancel stay in view.
    const sizes = await list.evaluate((el) => ({ client: el.clientHeight, scroll: el.scrollHeight }));
    expect(sizes.client).toBeLessThan(256);
    expect(sizes.scroll).toBeGreaterThan(sizes.client);
    for (const name of ['OK', 'Cancel']) {
      const b = (await panel.getByRole('button', { name }).boundingBox())!;
      expect(b.y + b.height).toBeLessThanOrEqual(box.y + box.height + 0.5);
    }
    // The keyboard still reaches the last loaded value inside the shorter list.
    await list.focus();
    await page.keyboard.press('PageDown');
    await page.keyboard.press('PageDown');
    const active = list.locator('.salmon-data-grid-facet-list__option[data-active]');
    const a = (await active.boundingBox())!;
    const l = (await list.boundingBox())!;
    expect(a.y + a.height).toBeLessThanOrEqual(l.y + l.height + 0.5);
    expect(problems).toEqual([]);
  });
});

test.describe('filter row clear button', () => {
  test('shows with text, clears the column filter and keeps focus in the cell', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, `${SMALL}&qfilter=row`);
    const cell = page.locator('.salmon-data-grid-filter-bar__cell[data-column-id="s1"]');
    const clear = cell.getByRole('button', { name: 'Clear Text 1 filter' });
    const input = page.getByRole('textbox', { name: 'Filter Text 1' });
    await expect(clear).toBeHidden();
    await input.fill('word-1');
    await expect(clear).toBeVisible();
    await input.press('Enter');
    await expect.poll(async () => (await filters(page)).length).toBe(1);
    // Applied elsewhere and unfocused: the filtered cell still offers it.
    await page.locator('.salmon-data-grid-header-cell[data-column-id="s2"]').click();
    await expect(clear).toBeVisible();
    await clear.click();
    expect(await filters(page)).toEqual([]);
    await expect(input).toHaveValue('');
    await expect(input).toBeFocused();
    // Keyboard: Tab from the input reaches it.
    await input.fill('word-2');
    await input.press('Enter');
    await expect.poll(async () => (await filters(page)).length).toBe(1);
    await input.press('Tab');
    await expect(clear).toBeFocused();
    await page.keyboard.press('Enter');
    expect(await filters(page)).toEqual([]);
    expect(problems).toEqual([]);
  });

  test('typing keeps the focus in the input when the first row leaves and comes back', async ({ page }) => {
    await openGrid(page, `${SMALL}&qfilter=row`);
    const input = page.getByRole('textbox', { name: 'Filter Text 1' });
    const firstRow = page.locator('.salmon-data-grid-row[data-row-id="r0"]');
    await input.click();
    await page.keyboard.type('no such text');
    await page.keyboard.press('Enter');
    await expect(firstRow).toHaveCount(0);
    await expect(input).toBeFocused();
    // Escape clears the filter: the row with the tab stop cell mounts again.
    await page.keyboard.press('Escape');
    await expect(firstRow).toHaveCount(1);
    await expect(input).toBeFocused();
  });
});
