import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { PIVOT_DEFAULT_LOCALE_TEXT, PivotController, PivotFieldList, PivotTable, pivotToSeries, type PivotLocaleText, type PivotModelInput } from '@salmonui/pivot-table';
import { compileFormula, createPivotEngine, createPivotWorkerEngine, PivotFormulaError, type WorkerLike } from '@salmonui/pivot-table/engine';
import { attachPivotWorker } from '@salmonui/pivot-table/engine/worker';
import { exportPivotTable, pivotCsv } from '../dist/pivot-table/export-impl.js';
import { createText, keySuffix, type PivotLocaleTextKey, type PivotText } from '../dist/pivot-table/locale.js';

// LocaleProvider: the pivot parts read the
// provider's `pivotTable` catalog under their own `localeText`.

interface Sale {
  region: string;
  year: number;
  amount: number;
}

const MODEL: PivotModelInput = { rows: [{ field: 'region' }], columns: [{ field: 'year' }], values: [{ field: 'amount', aggregate: 'sum' }] };
const data: Sale[] = [
  { region: 'Asia', year: 2024, amount: 10 },
  { region: 'Europe', year: 2025, amount: 20 },
];

const inProvider = (element: ReactElement): string => renderToString(createElement(LocaleProvider, { locale: 'zh-Hant', localeText: zhHant }, element));

describe('PivotTable in a LocaleProvider', () => {
  it('renders the zh-Hant catalog in the table and the field list', () => {
    const pivot = new PivotController<Sale>({ data, defaultPivotModel: MODEL });
    const html = inProvider(createElement('div', null, createElement(PivotTable<Sale>, { pivot, toolbar: ['expandAll'] }), createElement(PivotFieldList<Sale>, { pivot })));
    assert.match(html, /aria-label="樞紐分析表"/);
    assert.match(html, /樞紐分析表工具列/);
    assert.match(html, /搜尋欄位/);
  });

  it('the own localeText wins over the provider', () => {
    const pivot = new PivotController<Sale>({ data, defaultPivotModel: MODEL });
    const html = inProvider(createElement(PivotTable<Sale>, { pivot, toolbar: ['expandAll'], localeText: { pivotTable: 'Sales pivot' } }));
    assert.match(html, /aria-label="Sales pivot"/);
    assert.match(html, /樞紐分析表工具列/);
    assert.doesNotMatch(renderToString(createElement(PivotTable<Sale>, { pivot })), /樞紐分析表/);
  });
});

describe('pivot option labels, formula errors and plural forms', () => {
  it('names aggregates from the provider, under the own localeText', () => {
    const pivot = new PivotController<Sale>({ data, defaultPivotModel: MODEL });
    assert.match(inProvider(createElement(PivotFieldList<Sale>, { pivot })), /amount 的加總/);
    assert.match(inProvider(createElement(PivotFieldList<Sale>, { pivot, localeText: { aggregateSum: '總和' } })), /amount 的總和/);
    assert.match(renderToString(createElement(PivotFieldList<Sale>, { pivot })), /Sum of amount/);
  });

  it('keeps the English option labels made from the codes', () => {
    for (const [key, label] of Object.entries(PIVOT_DEFAULT_LOCALE_TEXT)) {
      const code = /^(?:operator|datePart)([A-Z]\w*)$/.exec(key)?.[1];
      if (code) assert.equal(label, code.replace(/(?!^)([A-Z])/g, ' $1').toLowerCase());
    }
  });

  it('formula errors have a translatable text equal to the English message by default', () => {
    const formulas = ['"Sum(Amount)', '1 # 2', '(1 2', '(1 + 2', '"Total(Amount)"', '"Sum()"', 'Sum(Price)', '"Amount"', 'x + 1', 'FOO(1)', 'IF(1)', 'ABS(1, 2)', 'ROUND(1, 2, 3)', '1 +', '1 2'];
    const codes = new Set<string>();
    const errorOf = (formula: string): PivotFormulaError => {
      try {
        compileFormula(formula, ['Amount']);
      } catch (e) {
        if (e instanceof PivotFormulaError) return e;
      }
      throw new Error(`${formula} compiled`);
    };
    const show = (text: PivotText<PivotLocaleTextKey>, e: PivotFormulaError): string => text(`formula${keySuffix(e.code!)}`, { ...e.params, position: e.position, column: e.position + 1 });
    for (const formula of formulas) {
      const e = errorOf(formula);
      codes.add(e.code!);
      assert.equal(show(createText(undefined, undefined, PIVOT_DEFAULT_LOCALE_TEXT), e), `${e.message} (${e.position + 1})`);
    }
    assert.equal(codes.size, formulas.length);
    assert.equal(show(createText(zhHant['pivotTable'] as PivotLocaleText, 'zh-Hant', PIVOT_DEFAULT_LOCALE_TEXT), errorOf('Sum(Price)')), '第 1 個字元：不明的欄位「Price」');
  });

  it('chooses plural forms for the locale and still takes a plain string', () => {
    const text = createText({ members: { one: '{count} элемент', few: '{count} элемента', many: '{count} элементов', other: '{count} элемента' }, drillRows: 'строк: {count}' }, 'ru');
    assert.deepEqual([1, 2, 5, 21].map((count) => text('members', { count })), ['1 элемент', '2 элемента', '5 элементов', '21 элемент']);
    assert.equal(text('drillRows', { count: 2 }), 'строк: 2');
    assert.equal(createText(undefined)('members', { count: 1 }), '1 members');
  });
});

describe('labels written by the pivot engine', () => {
  interface Row {
    region: string | null;
    city: string;
    amount: number;
  }
  const rows: Row[] = [
    { region: null, city: 'Oslo', amount: 1 },
    { region: '(Blank)', city: 'Rome', amount: 2 },
    { region: 'Asia', city: 'Tokyo', amount: 4 },
  ];
  const model: PivotModelInput = { rows: [{ field: 'region' }, { field: 'city' }], values: [{ field: 'amount', aggregate: 'sum' }], expanded: 'all', totals: { grand: 'both', grandPosition: 'end', sub: true, subPosition: 'end' } };
  const zhText = createText(zhHant['pivotTable'] as PivotLocaleText, 'zh-Hant');

  function inProcessWorker(): WorkerLike {
    const toWorker: ((e: { data: unknown }) => void)[] = [];
    const toHost: ((e: { data: unknown }) => void)[] = [];
    const deliver = (list: typeof toHost, m: unknown) => queueMicrotask(() => list.forEach((l) => l({ data: structuredClone(m) })));
    attachPivotWorker({ postMessage: (m) => deliver(toHost, m), addEventListener: (_t, l) => toWorker.push(l) });
    return { postMessage: (m) => deliver(toWorker, m), addEventListener: (_t, l) => toHost.push(l) };
  }

  async function mounted(options: ConstructorParameters<typeof PivotController<Row>>[0]): Promise<{ pivot: PivotController<Row>; unmount: () => void }> {
    const pivot = new PivotController<Row>(options);
    const unmount = pivot.mount();
    const ready = () => pivot.status === 'ready' && pivot.result!.rowCount > 0 && pivot.result!.memberAt('rows', 0).label !== '';
    for (let i = 0; i < 200 && !ready(); i++) await new Promise((resolve) => setTimeout(resolve, 5));
    assert.ok(ready(), 'the engine is not ready');
    return { pivot, unmount };
  }

  it('translates only the display of the blank member, for local, Worker and custom engines', async () => {
    const engines = {
      local: { data: rows, defaultPivotModel: model },
      worker: { data: rows, defaultPivotModel: model, worker: inProcessWorker() as never },
      custom: { defaultPivotModel: model, createEngine: (o: { model: unknown }) => createPivotWorkerEngine(inProcessWorker(), { data: rows, model: o.model as PivotModelInput }) },
    };
    for (const [name, options] of Object.entries(engines)) {
      const { pivot, unmount } = await mounted(options);
      const before = JSON.stringify(pivot.getState());
      for (const layout of ['compact', 'tabular'] as const) {
        const html = inProvider(createElement(PivotTable<Row>, { pivot, layout }));
        assert.match(html, />\(空白\)</, `${name} ${layout}`);
        // The member whose value is the text "(Blank)" is data.
        assert.match(html, />\(Blank\)</, `${name} ${layout}`);
        assert.doesNotMatch(renderToString(createElement(PivotTable<Row>, { pivot, layout })), /空白/);
      }
      assert.match(inProvider(createElement(PivotTable<Row>, { pivot, localeText: { blank: '無地區' } })), />無地區</);
      assert.equal(pivot.result!.memberAt('rows', 0).label, '(Blank)', name);
      assert.deepEqual((await pivot.getMembersAsync('region')).map((m) => [m.key, m.label]), [[null, '(Blank)'], ['(Blank)', '(Blank)'], ['Asia', 'Asia']], name);
      assert.equal(JSON.stringify(pivot.getState()), before, name);
      unmount();
    }
  });

  it('keeps the labels a custom engine sets itself', async () => {
    const { pivot, unmount } = await mounted({ defaultPivotModel: model, createEngine: (o) => createPivotEngine({ data: rows, model: o.model as PivotModelInput, text: { blank: 'n/a' } }) });
    const html = inProvider(createElement(PivotTable<Row>, { pivot }));
    assert.match(html, />n\/a</);
    assert.doesNotMatch(html, />\(空白\)</);
    unmount();
  });

  it('exports translated blank, subtotal and grand total labels; English stays the engine text', async () => {
    const pivot = new PivotController<Row>({ data: rows, defaultPivotModel: model });
    const english = pivotCsv(pivot.result!, createText(undefined));
    assert.match(english, /^ *\(Blank\) Total,1\r$/m);
    assert.match(english, /^ *Asia Total,4\r$/m);
    assert.match(pivotCsv(pivot.result!, zhText), /^ *\(空白\) 合計,1\r$/m);
    const writers = { pivot: () => import('@salmonui/export/pivot') as never };
    const write = async (text: PivotText) => String((await exportPivotTable(pivot as never, 'csv', { download: false, rowLayout: 'tabular' }, writers, text))?.data);
    assert.match(await write(createText(undefined)), /Asia Total[^]*Grand Total/);
    const zh = await write(zhText);
    for (const label of ['(空白)', '(Blank)', '(空白) 合計', 'Asia 合計', '總計']) assert.ok(zh.includes(label), `${label} in ${zh}`);
    assert.doesNotMatch(zh, / Total/);
  });

  it('chart categories use the blank label', () => {
    const { result } = new PivotController<Row>({ data: rows, defaultPivotModel: { ...model, rows: [{ field: 'region' }] } });
    assert.deepEqual(pivotToSeries(result).categories, ['(Blank)', '(Blank)', 'Asia']);
    assert.deepEqual(pivotToSeries(result, { localeText: { blank: '(空白)' } }).categories, ['(空白)', '(Blank)', 'Asia']);
  });

  // Quarter 3 of 2023 is out of range; `code` holds data that only looks like the engine's labels.
  const dated = [
    { date: '2023-07-01', code: '(Out of Range)', qty: 1, amount: 1 },
    { date: '2024-02-01', code: 'Q1', qty: 1, amount: 2 },
    { date: '2024-05-01', code: 'Q1', qty: 2, amount: 4 },
  ];
  const datedFields = [{ field: 'date', type: 'date' as const }, { field: 'code' }, { field: 'qty' }, { field: 'amount' }];
  const datedModel = (field: string, part: 'quarters' | 'quarterYear', extra: PivotModelInput = {}): PivotModelInput => ({
    rows: [{ field }],
    values: [{ field: 'amount', aggregate: 'sum' }],
    groups: { date: { kind: 'date', parts: [part], start: '2024-01-01' } },
    ...extra,
  });

  it('translates only the display of out of range and quarter members, for local, Worker and custom engines', async () => {
    const model = datedModel('date', 'quarters', { rows: [{ field: 'date' }, { field: 'qty' }], expanded: 'all' });
    const engines = {
      local: { data: dated, fields: datedFields, defaultPivotModel: model },
      worker: { data: dated, fields: datedFields, defaultPivotModel: model, worker: inProcessWorker() as never },
      custom: { defaultPivotModel: model, createEngine: (o: { model: unknown }) => createPivotWorkerEngine(inProcessWorker(), { data: dated, fields: datedFields, model: o.model as PivotModelInput }) },
    };
    for (const [name, options] of Object.entries(engines)) {
      const { pivot, unmount } = await mounted(options as never);
      const before = JSON.stringify(pivot.getState());
      for (const layout of ['compact', 'tabular'] as const) {
        const html = inProvider(createElement(PivotTable<Row>, { pivot, layout }));
        for (const label of ['(超出範圍)', '第 1 季', '第 2 季']) assert.ok(html.includes(`>${label}<`), `${name} ${layout} ${label}`);
        assert.doesNotMatch(html, />(Q[12]|\(Out of Range\))</, `${name} ${layout}`);
        assert.match(renderToString(createElement(PivotTable<Row>, { pivot, layout })), />Q1<[^]*>\(Out of Range\)</);
      }
      assert.deepEqual((await pivot.getMembersAsync('date')).map((m) => [m.key, m.label]), [[1, 'Q1'], [2, 'Q2'], ['(Out of Range)', '(Out of Range)']], name);
      assert.equal(JSON.stringify(pivot.getState()), before, name);
      unmount();
    }
  });

  it('puts the quarter and the year of a quarterYear part where the text says', () => {
    const pivot = new PivotController({ data: dated, fields: datedFields, defaultPivotModel: datedModel('date', 'quarterYear') });
    assert.match(pivotCsv(pivot.result!, zhText), /\r\n2024 年第 1 季,2\r\n2024 年第 2 季,4\r\n/);
    assert.match(pivotCsv(pivot.result!, createText(undefined)), /\r\nQ1 2024,2\r\nQ2 2024,4\r\n/);
  });

  it('keeps data with the same text as an engine label', () => {
    const groups = datedModel('code', 'quarters');
    assert.match(pivotCsv(new PivotController({ data: dated, fields: datedFields, defaultPivotModel: groups }).result!, zhText), /\(Out of Range\),1\r\nQ1,6\r\n/);
  });

  it('chart totals use the catalog with includeTotals', () => {
    const { result } = new PivotController<Row>({ data: rows, defaultPivotModel: { ...model, rows: [{ field: 'region' }] } });
    assert.equal(pivotToSeries(result, { includeTotals: true }).categories.at(-1), 'Grand Total');
    assert.equal(pivotToSeries(result, { includeTotals: true, localeText: zhHant['pivotTable'] as PivotLocaleText }).categories.at(-1), '總計');
  });
});
