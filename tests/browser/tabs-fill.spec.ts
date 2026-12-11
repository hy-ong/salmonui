import { expect, test, type Page } from '@playwright/test';
import { collectProblems, DEV_URL } from './helpers.ts';

// TabPanel fill: a paged Data Grid at height="100%" in a fill panel takes the
// height its parent leaves (Drawer / Dialog body, Container fill
// Stack.Item grow, Card body) and scrolls inside; a longer panel without fill
// leaves Tabs at its content height and the parent scrolls, with the tab list
// still clickable. In a Dialog without a height (its content height, up to
// its max-height) the same content keeps the grid at its rows' height, and
// with more rows the Dialog stops at its max-height and the grid scrolls
// inside. Page: examples/vite-spa/tabs-fill.html.

const PAGE = `${DEV_URL}tabs-fill.html`;

async function open(page: Page, query: string): Promise<void> {
  await page.goto(`${PAGE}?${query}`);
  await page.waitForSelector('.salmon-data-grid-pager, .salmon-tab-panel[data-selected] .line');
}

interface Layout {
  readonly parentBottom: number;
  readonly pagerBottom: number;
  readonly bodyScrolls: boolean;
  readonly gridScrolls: boolean;
  readonly tabsHeight: number;
  readonly contentHeight: number;
}

// parent: the scrolling parent (.salmon-dialog-body) or the parent of Tabs.
const layout = (page: Page, parent: string) =>
  page.evaluate((sel): Layout => {
    const box = document.querySelector<HTMLElement>(sel)!;
    const style = getComputedStyle(box);
    const r = box.getBoundingClientRect();
    const vp = document.querySelector<HTMLElement>('.salmon-data-grid-viewport');
    return {
      parentBottom: r.bottom - parseFloat(style.paddingBlockEnd) - parseFloat(style.borderBlockEndWidth),
      pagerBottom: document.querySelector('.salmon-data-grid-pager')?.getBoundingClientRect().bottom ?? NaN,
      bodyScrolls: box.scrollHeight > box.clientHeight + 1,
      gridScrolls: !!vp && vp.scrollHeight > vp.clientHeight + 1,
      tabsHeight: document.querySelector('.salmon-tabs')?.getBoundingClientRect().height ?? NaN,
      contentHeight: box.clientHeight - parseFloat(style.paddingBlockStart) - parseFloat(style.paddingBlockEnd),
    };
  }, parent);

// The panel padding between the pager and the parent's content box: 12px on
// the page (a Stack.Item); 0 in a padded container (Dialog or Drawer body,
// Card body), whose own padding lines the grid up with the title and the
// tab list.
const PANEL_PADDING = 12;
const IN_CONTAINER = 0;

test.describe('TabPanel fill', () => {
  for (const where of ['drawer', 'dialog'] as const) {
    for (const height of [900, 600]) {
      test(`${where} ${height}px: the fill panel's grid reaches the body bottom; many rows scroll the grid, not the body`, async ({ page }) => {
        const problems = collectProblems(page);
        await page.setViewportSize({ width: 1440, height });
        for (const rows of [2, 60]) {
          await open(page, `in=${where}&rows=${rows}`);
          const l = await layout(page, '.salmon-dialog-body');
          expect(Math.round(l.tabsHeight)).toBe(Math.round(l.contentHeight));
          expect(Math.abs(l.parentBottom - IN_CONTAINER - l.pagerBottom)).toBeLessThanOrEqual(1);
          expect(l.bodyScrolls).toBe(false);
          expect(l.gridScrolls).toBe(rows === 60);
        }
        expect(problems).toEqual([]);
      });
    }
  }

  for (const height of [900, 600]) {
    test(`dialog without a height ${height}px: the grid at its rows' height, or the Dialog at its max-height and the grid scrolling`, async ({ page }) => {
      const problems = collectProblems(page);
      await page.setViewportSize({ width: 1440, height });
      // In a fill panel, and the grid alone in the body (?bare): no panel padding either way.
      for (const [bare, padding] of [['', IN_CONTAINER], ['&bare', 0]] as const) {
        for (const rows of [2, 60]) {
          await open(page, `in=dialog&dialogHeight=none&rows=${rows}${bare}`);
          const l = await layout(page, '.salmon-dialog-body');
          const d = await page.evaluate(() => {
            const vp = document.querySelector<HTMLElement>('.salmon-data-grid-viewport')!;
            return {
              dialog: document.querySelector('.salmon-dialog')!.getBoundingClientRect().height,
              footerTop: document.querySelector('.salmon-dialog-footer')!.getBoundingClientRect().top,
              viewport: vp.clientHeight,
              rowsHeight: vp.scrollHeight,
            };
          });
          expect(l.bodyScrolls).toBe(false);
          expect(Math.abs(l.parentBottom - padding - l.pagerBottom)).toBeLessThanOrEqual(1);
          expect(l.pagerBottom).toBeLessThanOrEqual(d.footerTop);
          if (rows === 2) {
            expect(d.dialog).toBeLessThan(height - 32 - 1);
            expect(d.viewport).toBe(d.rowsHeight);
            expect(d.viewport).toBeGreaterThan(100);
          } else {
            expect(Math.abs(d.dialog - (height - 32))).toBeLessThanOrEqual(1);
            expect(l.gridScrolls).toBe(true);
          }
        }
      }
      expect(problems).toEqual([]);
    });
  }

  for (const height of [900, 600]) {
    test(`dialog placement top ${height}px: tall content stops 16px above the viewport bottom with the footer in view`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height });
      // The fill panel's grid with many rows, and a long panel without fill (the body scrolls).
      for (const query of ['rows=60', 'tab=basic']) {
        await open(page, `in=dialog&dialogHeight=none&dialogPlacement=top&${query}`);
        const d = await page.evaluate(() => ({
          top: document.querySelector('.salmon-dialog')!.getBoundingClientRect().top,
          bottom: document.querySelector('.salmon-dialog')!.getBoundingClientRect().bottom,
          footerBottom: document.querySelector('.salmon-dialog-footer')!.getBoundingClientRect().bottom,
        }));
        expect(Math.round(d.top)).toBe(48);
        expect(Math.round(d.bottom)).toBe(height - 16);
        expect(d.footerBottom).toBeLessThanOrEqual(height - 16 + 0.5);
      }
    });
  }

  test('in a Dialog or Drawer body the panel content shares the 12px inset with the title and the tab list', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const where of ['drawer', 'dialog'] as const) {
      await open(page, `in=${where}&tab=basic`);
      const e = await page.evaluate(() => {
        const box = document.querySelector('.salmon-dialog')!.getBoundingClientRect();
        const title = document.querySelector<HTMLElement>('.salmon-dialog-title')!;
        const list = document.querySelector('.salmon-tab-list')!.getBoundingClientRect();
        const line = document.querySelector('.salmon-tab-panel[data-selected] .line')!.getBoundingClientRect();
        const titleStart = title.getBoundingClientRect().left + parseFloat(getComputedStyle(title).paddingInlineStart);
        // The end side against the tab list: a scrolling body's scrollbar narrows both.
        return { title: titleStart - box.left, list: list.left - box.left, start: line.left - box.left, end: line.right - list.right, gap: line.top - list.bottom };
      });
      expect(e.start).toBeCloseTo(e.title, 0);
      expect(e.list).toBeCloseTo(e.title, 0);
      expect(e.end).toBeCloseTo(0, 0);
      expect(e.gap).toBeCloseTo(12, 0);
    }
  });

  test('a longer panel without fill: Tabs keeps its content height, the body scrolls and the tab list stays clickable', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 600 });
    await open(page, 'in=drawer&rows=60');
    await page.getByRole('tab', { name: 'Basic' }).click();
    await expect(page.locator('.salmon-tab-panel[data-selected] .line').first()).toBeVisible();
    const l = await layout(page, '.salmon-dialog-body');
    expect(l.tabsHeight).toBeGreaterThan(l.contentHeight);
    expect(l.bodyScrolls).toBe(true);
    await page.getByRole('tab', { name: 'History' }).click();
    await expect(page.getByRole('tab', { name: 'History' })).toHaveAttribute('aria-selected', 'true');
    const back = await layout(page, '.salmon-dialog-body');
    expect(back.bodyScrolls).toBe(false);
    expect(Math.abs(back.parentBottom - IN_CONTAINER - back.pagerBottom)).toBeLessThanOrEqual(1);
  });

  test('a Tabs with a set height and a taller panel keeps the tab list above the panel (clickable)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 600 });
    for (const placement of ['top', 'bottom', 'start', 'end'] as const) {
      await open(page, `in=drawer&rows=60&fixed&tab=basic&placement=${placement}`);
      const list = (await page.locator('.salmon-tab-list').boundingBox())!;
      expect(list.height).toBeGreaterThan(30);
      await page.getByRole('tab', { name: 'History' }).click();
      await expect(page.getByRole('tab', { name: 'History' })).toHaveAttribute('aria-selected', 'true');
    }
  });

  for (const placement of ['bottom', 'start', 'end'] as const) {
    test(`placement="${placement}": the fill panel's grid fills the body`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 600 });
      await open(page, `in=drawer&rows=60&placement=${placement}`);
      const l = await layout(page, '.salmon-dialog-body');
      expect(Math.round(l.tabsHeight)).toBe(Math.round(l.contentHeight));
      expect(l.bodyScrolls).toBe(false);
      expect(l.gridScrolls).toBe(true);
      const panel = (await page.locator('.salmon-tab-panel[data-selected]').boundingBox())!;
      expect(Math.abs(panel.y + panel.height - IN_CONTAINER - l.pagerBottom)).toBeLessThanOrEqual(1);
    });
  }

  for (const where of ['stack', 'card'] as const) {
    test(`${where}: the fill panel's grid takes the height left`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 600 });
      await open(page, `in=${where}&rows=60`);
      const parent = where === 'stack' ? '.salmon-stack-item' : '.salmon-card-body';
      const l = await layout(page, parent);
      expect(Math.round(l.tabsHeight)).toBe(Math.round(l.contentHeight));
      expect(Math.abs(l.parentBottom - (where === 'stack' ? PANEL_PADDING : IN_CONTAINER) - l.pagerBottom)).toBeLessThanOrEqual(1);
      expect(l.gridScrolls).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight)).toBe(true);
    });
  }
});
