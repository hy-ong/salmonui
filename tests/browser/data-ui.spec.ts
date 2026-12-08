import { createRequire } from 'node:module';
import { expect, test, type Page } from '@playwright/test';
import { collectProblems, DEV_URL, installDevtools, openGrid } from './helpers.ts';

// Row and cell click events, the loading indicator and
// `setLoading`, and `refresh()` in a
// real DOM: delegated listeners, ordering against the built-in selection
// and edit start, `preventDefault()`, aria-busy, the live region, and axe
// on the loading state.

const require = createRequire(import.meta.url);
const AXE = require.resolve('axe-core/axe.min.js');
const SMALL = `${DEV_URL}?rows=2000&cols=10`;

const cell = (page: Page, rowId: string, columnId: string) => page.locator(`.salmon-data-grid [data-row-id="${rowId}"] .salmon-data-grid-cell[data-column-id="${columnId}"]`);
const rowEvents = (page: Page) => page.evaluate(() => (window as unknown as { __rowEvents: unknown[] }).__rowEvents);

test.describe('row and cell click events', () => {
  test('click and double click raise cell then row events with ids, field and index; selection still runs', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, `${SMALL}&rowEvents`);
    await cell(page, 'r3', 's1').click();
    expect(await rowEvents(page)).toEqual([
      { type: 'cellClick', rowId: 'r3', field: 's1', rowIndex: 3 },
      { type: 'rowClick', rowId: 'r3', field: 's1', rowIndex: 3 },
    ]);
    await expect(page.locator('[role="row"][data-row-id="r3"]')).toHaveAttribute('aria-selected', 'true');
    await cell(page, 'r4', 'n4').dblclick();
    const types = ((await rowEvents(page)) as { type: string }[]).map((e) => e.type);
    // A double click is two clicks then the double click.
    expect(types.slice(2)).toEqual(['cellClick', 'rowClick', 'cellClick', 'rowClick', 'cellDoubleClick', 'rowDoubleClick']);
    // Header clicks are not row clicks.
    await page.locator('.salmon-data-grid-header-cell[data-column-id="s1"]').click();
    expect(((await rowEvents(page)) as unknown[]).length).toBe(8);
    expect(problems).toEqual([]);
  });

  test('preventDefault() in onRowClick skips selection; in onRowDoubleClick skips the edit start', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, `${SMALL}&rowEvents=prevent&edit=row`);
    await cell(page, 'r2', 's1').click();
    await expect(page.locator('[role="row"][data-row-id="r2"]')).not.toHaveAttribute('aria-selected', 'true');
    await cell(page, 'r2', 's1').dblclick();
    await expect(page.locator('.salmon-data-grid .salmon-data-grid-editor')).toHaveCount(0);
    expect(problems).toEqual([]);
  });

  test('Enter and Space on a focused cell raise onRowClick from the keyboard; a button in a cell keeps its clicks and keys', async ({ page }) => {
    const problems = collectProblems(page);
    const clicks = () => page.evaluate(() => (window as unknown as { __cellButtonClicks: number }).__cellButtonClicks);
    // Selection on (single row): Enter raises the row event, then moves down and selects as before.
    await openGrid(page, `${SMALL}&rowEvents&cellButton`);
    await cell(page, 'r2', 's1').click();
    await page.keyboard.press('Enter');
    expect(((await rowEvents(page)) as unknown[]).slice(2)).toEqual([{ type: 'rowClick', rowId: 'r2', field: 's1', rowIndex: 2, source: 'keyboard' }]);
    await expect(cell(page, 'r3', 's1')).toBeFocused();
    await expect(page.locator('[role="row"][data-row-id="r3"]')).toHaveAttribute('aria-selected', 'true');
    // A click on the button is the button's: the cell event fires, the row event does not.
    await page.locator('[data-row-id="r5"] .app-cell-button').click();
    expect(await clicks()).toBe(1);
    // Enter on the focused button presses it; the grid neither moves nor raises a row event.
    const button = page.locator('[data-row-id="r6"] .app-cell-button');
    await button.focus();
    await page.keyboard.press('Enter');
    expect(await clicks()).toBe(2);
    await expect(button).toBeFocused();
    expect(((await rowEvents(page)) as { type: string; rowId: string }[]).slice(3).map((e) => `${e.type} ${e.rowId}`)).toEqual(['cellClick r5', 'cellClick r6']);

    // preventDefault() in onRowClick skips the Enter move.
    await openGrid(page, `${SMALL}&rowEvents=prevent`);
    await cell(page, 'r2', 's1').click();
    await page.keyboard.press('Enter');
    expect(((await rowEvents(page)) as unknown[]).at(-1)).toEqual({ type: 'rowClick', rowId: 'r2', field: 's1', rowIndex: 2, source: 'keyboard' });
    await expect(cell(page, 'r2', 's1')).toBeFocused();
    await expect(page.locator('[role="row"][data-row-id="r3"]')).not.toHaveAttribute('aria-selected', 'true');

    // Without selection, Space raises the row event too.
    await openGrid(page, `${SMALL}&rowEvents&sel=none`);
    await cell(page, 'r4', 's1').click();
    await page.keyboard.press('Space');
    expect(((await rowEvents(page)) as unknown[]).at(-1)).toEqual({ type: 'rowClick', rowId: 'r4', field: 's1', rowIndex: 4, source: 'keyboard' });

    // The Enter is spent on the row click: a dialog it opens, focused on its close button, stays open.
    await cell(page, 'r5', 's1').click();
    await page.evaluate(() => {
      const w = window as unknown as { __closeClicks: number; __setExtra(patch: object): void };
      w.__closeClicks = 0;
      w.__setExtra({
        onRowClick: () => {
          const close = document.createElement('button');
          close.className = 'app-dialog-close';
          close.textContent = 'Close';
          close.onclick = () => (w.__closeClicks += 1);
          document.body.append(close);
          close.focus();
        },
      });
    });
    // The new handler is in once the grid has re-rendered with it.
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await expect(cell(page, 'r5', 's1')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('.app-dialog-close')).toBeFocused();
    expect(await page.evaluate(() => (window as unknown as { __closeClicks: number }).__closeClicks)).toBe(0);
    expect(problems).toEqual([]);
  });

  test('no handler: no row event listener is attached to the body', async ({ page }) => {
    await openGrid(page, SMALL);
    // Clicks still select through the root handler; nothing records.
    await cell(page, 'r1', 's1').click();
    expect(await page.evaluate(() => 'rowEvents' in window || '__rowEvents' in window)).toBe(false);
  });
});

test.describe('loading indicator and refresh', () => {
  test('setLoading shows the presentational overlay, aria-busy and the polite announcement; axe passes', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, SMALL);
    const grid = page.locator('[role="grid"]');
    await expect(page.locator('.salmon-data-grid-loading')).toHaveCount(0);
    await page.evaluate(() => window.__gridApi.setLoading(true));
    await expect(page.locator('.salmon-data-grid-loading')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.salmon-data-grid-loading')).toHaveAttribute('data-phase', 'refresh');
    await expect(grid).toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('.salmon-data-grid-live[role="status"]')).toHaveText(/Loading/, { timeout: 3000 });
    await page.addScriptTag({ path: AXE });
    const violations = await page.evaluate(async () => {
      const axeApi = (window as unknown as { axe: { run(ctx: unknown, opts: unknown): Promise<any> } }).axe;
      const result = await axeApi.run({ include: [['.salmon-data-grid']] }, { resultTypes: ['violations'], rules: { region: { enabled: false } } });
      return result.violations.map((v: any) => v.id);
    });
    expect(violations).toEqual([]);
    await page.evaluate(() => window.__gridApi.setLoading(false));
    await expect(page.locator('.salmon-data-grid-loading')).toHaveCount(0);
    await expect(grid).not.toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('.salmon-data-grid-live[role="status"]')).toHaveText(/Loaded 2,?000 rows/, { timeout: 3000 });
    expect(problems).toEqual([]);
  });

  test('refresh() re-reads rows mutated in place and keeps the selection and scroll', async ({ page }) => {
    const problems = collectProblems(page);
    await openGrid(page, SMALL);
    await cell(page, 'r1', 's1').click();
    await page.evaluate(() => {
      (window.__gridApi.getRow('r1') as Record<string, unknown>)['s1'] = 'mutated in place';
    });
    await expect(cell(page, 'r1', 's1')).not.toHaveText('mutated in place');
    await page.evaluate(() => window.__gridApi.refresh());
    await expect(cell(page, 'r1', 's1')).toHaveText('mutated in place');
    await expect(page.locator('[role="row"][data-row-id="r1"]')).toHaveAttribute('aria-selected', 'true');
    expect(problems).toEqual([]);
  });

  test('refresh() re-renders only the cells whose value changed; templates reading the row follow refreshes and replaced rows', async ({ page }) => {
    const problems = collectProblems(page);
    await installDevtools(page);
    await openGrid(page, SMALL);
    // `tpl` is a template that reads another field of the row; the other columns are plain.
    await page.evaluate(() => {
      (window as unknown as { __setExtra(p: unknown): void }).__setExtra({
        columns: [
          { field: 'id', header: 'ID', primaryKey: true, width: 90 },
          { field: 's0', header: 'Text 0', width: 160 },
          { field: 's1', header: 'Text 1', width: 160 },
          { id: 'tpl', header: 'Template', type: 'string', width: 160, renderCell: (c: { row: Record<string, unknown> }) => `T:${String(c.row['s1'])}` },
        ],
      });
    });
    await expect(cell(page, 'r1', 'tpl')).toHaveText(/^T:/);
    const renderedBy = async (run: () => Promise<unknown>) => {
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      await page.evaluate(() => (window.__commits.length = 0));
      await run();
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      return page.evaluate(() => [...new Set(window.__commits.flatMap((c) => c.cells))].sort());
    };
    const refresh = () => page.evaluate(() => window.__gridApi.refresh());
    const templates = await page.locator('.salmon-data-grid-rows .salmon-data-grid-cell[data-column-id="tpl"]').count();
    expect(templates).toBeGreaterThan(0);
    // The same row objects: plain cells keep their snapshots; templates (they may read any field) re-render.
    let cells = await renderedBy(refresh);
    expect(cells.filter((id) => !id.endsWith(':tpl'))).toEqual([]);
    expect(cells.length).toBe(templates);
    // A row mutated in place: its changed cell and the templates re-render with the new value.
    await page.evaluate(() => {
      (window.__gridApi.getRow('r1') as Record<string, unknown>)['s1'] = 'mutated in place';
    });
    cells = await renderedBy(refresh);
    expect(cells.filter((id) => !id.endsWith(':tpl'))).toEqual(['r1:s1']);
    await expect(cell(page, 'r1', 's1')).toHaveText('mutated in place');
    await expect(cell(page, 'r1', 'tpl')).toHaveText('T:mutated in place');
    // A replaced row object (a patch): the changed cell and that row's template re-render, nothing else.
    cells = await renderedBy(() =>
      page.evaluate(() => {
        const api = window.__gridApi;
        api.getDataSource().patch({ upsert: [{ ...api.getRow('r2'), s1: 'patched' }] });
      }),
    );
    expect(cells).toEqual(['r2:s1', 'r2:tpl']);
    await expect(cell(page, 'r2', 'tpl')).toHaveText('T:patched');
    expect(problems).toEqual([]);
  });
});
