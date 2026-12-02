import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { Chart } from '@salmonui/charts/chart';
import { BulletChart } from '@salmonui/charts/chart/bullet';
import { PeriodSelector, RangeSelector } from '@salmonui/charts/range-selector';
import { Sparkline } from '@salmonui/charts/sparkline';
import { HeatMap } from '@salmonui/charts/heat-map';
import { TreeMap } from '@salmonui/charts/tree-map';
import { SankeyChart } from '@salmonui/charts/sankey-chart';
import { FunnelChart, PieChart } from '@salmonui/charts/pie-chart';
import { Barcode, QRCode } from '@salmonui/charts/barcode';
import { technicalIndicators } from '@salmonui/charts/chart/indicators';
import { indicatorSeries, StockChart } from '@salmonui/charts/stock-chart';
import { buildModel, compileSpec } from '../dist/chart/model.js';
import type { ChartProps } from '../dist/chart/types.js';
import { Gauge } from '@salmonui/charts/gauge';
import { GeoMap } from '@salmonui/charts/geo-map';

// The chart families read the nearest LocaleProvider: its text through `text`, its locale for number and date
// formats; a chart's own `text` and `locale` still win.

const zh = (el: ReactElement, locale = 'zh-Hant'): string => renderToString(h(LocaleProvider, { locale, localeText: zhHant }, el));
const empty = { data: [], series: [{ xField: 'x', yField: 'y' }] };

describe('chart families under LocaleProvider', () => {
  it('chart: provider text, own text wins', () => {
    assert.match(zh(h(Chart, empty)), /class="salmon-viz-empty"[^>]*>沒有資料</);
    assert.match(zh(h(Chart, { ...empty, text: { noData: 'Nothing' } })), />Nothing</);
  });

  it('bulletChart: provider text for its own words', () => {
    const html = zh(h(BulletChart, { data: [{ k: 'A', v: 5, t: 7 }], categoryField: 'k', valueField: 'v', targetField: 't', legend: true }));
    assert.match(html, /aria-label="圖例"/);
    assert.match(html, /目標/);
  });

  it('rangeSelector: provider text, own text wins', () => {
    assert.match(zh(h(RangeSelector, { scale: 'linear', min: 0, max: 10 })), /aria-label="已選取範圍"/);
    assert.match(zh(h(RangeSelector, { scale: 'linear', min: 0, max: 10, text: { band: 'Window' } })), /aria-label="Window"/);
  });

  it('heatMap, treeMap, sankeyChart, pieChart, funnelChart, gauge, geoMap: names from the provider, own text wins', () => {
    const heat = zh(h(HeatMap, { data: [[1, 2], [3, 4]], legend: true }));
    assert.match(heat, /aria-roledescription="熱度圖" aria-label="熱度圖"/);
    assert.match(heat, /<caption>熱度圖<\/caption><thead><tr><th scope="col">列<\/th><th scope="col">欄<\/th><th scope="col">值<\/th>/);
    assert.match(zh(h(HeatMap, { data: [[1]], text: { heatMap: 'Matrix' } })), /aria-label="Matrix"/);
    const tree = zh(h(TreeMap, { data: [{ g: 'A', v: 2 }, { g: 'B', v: 3 }], weightField: 'v', levels: [{ groupBy: 'g' }], breadcrumbs: true }));
    assert.match(tree, /aria-roledescription="矩形樹狀圖"/);
    assert.match(tree, /<nav[^>]*aria-label="矩形樹狀圖路徑"/);
    assert.match(tree, /aria-current="location">全部</);
    assert.match(zh(h(SankeyChart, { nodes: [{ id: 'a' }, { id: 'b' }], links: [{ source: 'a', target: 'b', value: 1 }] })), /aria-roledescription="桑基圖"/);
    assert.match(zh(h(PieChart, { data: [1, 2] })), /aria-roledescription="圓餅圖"/);
    assert.match(zh(h(PieChart, { data: [1, 2], innerRadius: '50%' })), /aria-roledescription="環圈圖"/);
    assert.match(zh(h(FunnelChart, { data: [3, 2] })), /aria-roledescription="漏斗圖"/);
    assert.match(zh(h(FunnelChart, { data: [3, 2], text: { funnelChart: 'Pipeline' } })), /aria-roledescription="pipeline"/);
    assert.match(zh(h(Gauge, { axes: [{ min: 0, max: 10 }], pointers: [{ value: 3 }, { value: 5 }] })), /aria-label="儀表指針 2"/);
    const geo = zh(h(GeoMap, { layers: [{ shapes: { type: 'FeatureCollection', features: [] } }], zoom: true }));
    assert.match(geo, /aria-roledescription="地圖" aria-label="地圖"/);
    assert.match(geo, /role="toolbar" aria-label="縮放"/);
    assert.match(geo, /aria-label="放大"/);
  });

  it('sparkline: provider locale formats the summary, own locale wins', () => {
    const data = [1234.5, 2000, 1500];
    assert.match(zh(h(Sparkline, { data }), 'de-DE'), /最小值 1\.234,5/);
    assert.match(zh(h(Sparkline, { data, locale: 'en-US' }), 'de-DE'), /最小值 1,234\.5/);
  });

  const bars = [{ k: 'A', v: 1 }, { k: 'B', v: 3 }];
  const line = [{ xField: 'k', yField: 'v', name: 'V' }];
  const ohlc = Array.from({ length: 40 }, (_, i) => ({ d: new Date(Date.UTC(2026, 0, 1 + i)), o: i + 1, h: i + 2, l: i, c: i + 1, v: 10 }));
  const en = (el: ReactElement): string => renderToString(el);

  it('summaries and data tables: English by default under any locale, provider text, own text and description win', () => {
    // English plurals stay English when only the locale changes.
    assert.match(en(h(Chart, { data: bars.slice(0, 1), series: line, locale: 'ja' })), /V: 1 point, minimum 1, maximum 1, flat\./);
    assert.match(en(h(Sparkline, { data: [1], locale: 'ja' })), /aria-label="Sparkline, 1 point, /);
    assert.match(en(h(TreeMap, { data: [{ v: 2 }], weightField: 'v', locale: 'ja' })), />Tree map, 1 item, total 2\. 1: 2\.</);
    assert.match(en(h(PieChart, { series: [{ data: [1, 2] }, { data: [3] }] })), />Pie chart, 1 slices, 2 series\. 1: 3, 100%\.<.*<th scope="col">Label<\/th><th scope="col">Series<\/th>.*<td>Series 1<\/td>/);
    assert.match(en(h(HeatMap, { data: [[1, 2]] })), />Heat map, 1 rows by 2 columns, values from 1 to 2\.</);
    assert.match(en(h(SankeyChart, { nodes: [{ id: 'a' }, { id: 'b' }], links: [{ source: 'a', target: 'b', value: 1 }] })), />Sankey chart, 2 nodes, 1 flows, 2 columns\. a to b: 1\.</);
    assert.match(en(h(Gauge, { pointers: [{ value: 3 }, { value: 5 }] })), />Circular gauge, 0 to 100\. Pointer 1: 3; Pointer 2: 5\.<.*<caption>Gauge values<\/caption>/);
    const layers = [{ shapes: { type: 'FeatureCollection' as const, features: [] }, markers: { data: [{ latitude: 1, longitude: 2 }] } }];
    assert.match(en(h(GeoMap, { layers })), />Map, 0 shapes, 1 markers\.<.*<caption>Map data<\/caption>.*<th scope="row">Marker 1<\/th>/);

    const chart = zh(h(Chart, { data: bars, series: line }));
    assert.match(chart, /<figure[^>]*aria-label="折線圖，1 個數列，x 從 A 到 B"/);
    assert.match(chart, />折線圖，1 個數列，x 從 A 到 B。 V：2 個資料點，最小值 1，最大值 3，呈上升趨勢。</);
    assert.match(zh(h(Chart, { data: bars, series: line, text: { line: 'Trend' } })), />Trend，1 個數列/);
    const described = zh(h(Chart, { data: bars, series: line, description: 'Own.' }));
    assert.match(described, />Own\.</);
    assert.doesNotMatch(described, /個數列/);
    assert.match(zh(h(PieChart, { data: [1, 2] })), />圓餅圖，2 個扇形。 .*<th scope="col">標籤<\/th><th scope="col">值<\/th><th scope="col">百分比<\/th>/);
    assert.match(zh(h(FunnelChart, { data: [], text: { noData: 'Nothing' } })), />Nothing<.*>漏斗圖。沒有資料。</);
    assert.match(zh(h(PieChart, { data: [] })), /class="salmon-viz-empty"[^>]*>沒有資料</);
    assert.match(zh(h(PieChart, { data: Array.from({ length: 501 }, () => 1) })), />還有 1 列未顯示</);
    assert.match(zh(h(HeatMap, { data: [[1, 2]] })), />熱度圖，1 列，2 欄，值從 1 到 2。</);
    assert.match(zh(h(TreeMap, { data: [{ v: 2 }], weightField: 'v' })), />矩形樹狀圖，1 個項目，總計 2。 1: 2\.</);
    assert.match(zh(h(SankeyChart, { nodes: [{ id: 'a' }, { id: 'b' }], links: [{ source: 'a', target: 'b', value: 1 }] })), />桑基圖，2 個節點，1 個流向，2 欄。 a 至 b：1\.</);
    assert.match(zh(h(Gauge, { axes: [{ ranges: [{ from: 0, to: 50, label: 'Low', draggable: true }] }], pointers: [{ value: 3 }] })), /aria-label="Low 起點".*>圓形儀表，0 到 100。 值: 3\.<.*<th scope="row">指針 1<\/th>.*<th scope="row">區間 Low<\/th>/);
    assert.match(zh(h(GeoMap, { layers })), />地圖，0 個區域，1 個標記。<.*<caption>地圖資料<\/caption>.*<th scope="row">標記 1<\/th>/);
  });

  it('counts take the plural forms of the component or provider locale', () => {
    const text = { sparkline: { summary: { one: '{count} точка', few: '{count} точки', many: '{count} точек', other: '{count} точки' } } };
    const ru = (n: number, locale?: string) => renderToString(h(LocaleProvider, { locale: 'ru', localeText: text }, h(Sparkline, { data: Array.from({ length: n }, (_, i) => i), ...(locale ? { locale } : {}) })));
    assert.match(ru(1), /aria-label="1 точка"/);
    assert.match(ru(3), /aria-label="3 точки"/);
    assert.match(ru(5), /aria-label="5 точек"/);
    // The component's own locale: English has no `many`.
    assert.match(ru(5, 'en'), /aria-label="5 точки"/);
    const big = { data: Array.from({ length: 503 }, (_, i) => ({ k: i, v: i })), series: line };
    assert.match(en(h(Chart, { ...big, locale: 'ru', text: { moreRows: (n, plural) => `${n} ${plural}` } })), />3 few</);
    assert.match(en(h(Chart, { ...big, text: { moreRows: (n) => `+${n}` } })), />\+3</);
  });

  it('chart and stockChart: point text, announcements, trendline and indicator names', () => {
    const model = (props: ChartProps) => buildModel(props, compileSpec(props, props.series ?? [], new Set()), { width: 600, height: 300, zoom: {} }, technicalIndicators.layout);
    const props: ChartProps = {
      data: ohlc,
      series: [{ id: 'p', name: 'P', type: 'candle', xField: 'd', openField: 'o', highField: 'h', lowField: 'l', closeField: 'c', trendlines: [{ kind: 'linear' }] }],
      indicators: [{ kind: 'sma', seriesId: 'p', period: 2 }, { kind: 'macd', seriesId: 'p' }, { kind: 'stochastic', seriesId: 'p', name: 'S' }],
    };
    const base = model(props);
    assert.equal(base.series[0]?.yText(0), 'O 1 H 2 L 0 C 1');
    assert.equal(base.pointText(base.series[0]!, 0), `P, ${base.series[0]?.xText(0)}: O 1 H 2 L 0 C 1. 1 of 40.`);
    assert.deepEqual(base.series.slice(1).map((s) => s.name), ['P linear', 'SMA 2', 'MACD histogram', 'MACD', 'MACD signal', 'S %K', 'S %D']);
    const localized = model({ ...props, text: { ...zhHant.chart, sma: '均線' } });
    assert.equal(localized.series[0]?.yText(0), '開 1 高 2 低 0 收 1');
    assert.match(localized.pointText(localized.series[0]!, 0), /^P，.*：開 1 高 2 低 0 收 1。第 1 點，共 40 點。$/);
    assert.deepEqual(localized.series.slice(1).map((s) => s.name), ['P 線性趨勢線', '均線 2', 'MACD 柱狀圖', 'MACD', 'MACD 訊號線', 'S %K', 'S %D']);

    const fields = { x: 'd', close: 'c' };
    assert.deepEqual(['sma', 'bollinger', 'macd'].flatMap((k) => indicatorSeries(k as 'sma', ohlc, fields).map((s) => s.name)), ['SMA 14', 'Bollinger', 'Bollinger middle', 'MACD histogram', 'MACD', 'Signal']);
    assert.deepEqual(indicatorSeries('momentum', ohlc, fields, { momentum: '動量' }).map((s) => s.name), ['動量 14']);
    const stock = { data: ohlc, xField: 'd', closeField: 'c', volumeField: 'v', navigator: false };
    assert.match(en(h(StockChart, stock)), />YTD<.*<th scope="col">Price<\/th><th scope="col">Volume<\/th>/);
    assert.match(zh(h(StockChart, { ...stock, stockText: { year1: '一年' } })), />今年以來<.*>一年<.*<th scope="col">價格<\/th><th scope="col">成交量<\/th>/);
  });

  it('rangeSelector names the period buttons; barcode names the reason of an invalid value', () => {
    const periods = [{ id: 'all', unit: 'all' as const, label: 'All' }];
    assert.match(zh(h(PeriodSelector, { periods })), /aria-label="期間"/);
    assert.match(zh(h(RangeSelector, { scale: 'linear', min: 0, max: 10, periods, text: { period: 'Span' } })), /aria-label="Span"/);

    assert.match(zh(h(Barcode, { type: 'ean13', value: 'ABC' })), /aria-label="條碼無效：EAN-13 只能使用數字"/);
    assert.match(zh(h(QRCode, { value: '', localeText: { emptyValue: 'nothing' } })), /aria-label="QR Code 無效：nothing"/);
    assert.match(zh(h(Barcode, { type: 'ean13', value: 'ABC', invalidLabel: 'Bad: {reason}' })), /aria-label="Bad: EAN-13 只能使用數字"/);
    const digitCount = { one: '{count} цифра', few: '{count} цифры', many: '{type}: {min} или {count} цифр', other: '{count} цифры' };
    const ru = en(h(Barcode, { type: 'ean8', value: '1', locale: 'ru', localeText: { digitCount } }));
    assert.match(ru, /aria-label="Invalid barcode: EAN-8: 7 или 8 цифр"/);
    assert.doesNotMatch(ru, /locale/i);
  });
});
