// What the locale checks (./check.mjs) cannot read from the English sources:
// the exceptions, the sample arguments of function texts and where the
// components keep English text that no module exports. Every exception says
// why it exists. Keys are `family.key`.

/** Placeholders a translation may leave out. */
export const OPTIONAL_PLACEHOLDERS = [
  // `{position}` counts from 0 and `{column}` from 1: a sentence needs one of them.
  { key: /^pivotTable\.formula/, names: ['position'] },
];

/**
 * Placeholders a translation may use in place of English ones, per form (one
 * form may use them and another not): `{ new: [the ones it replaces] }`.
 */
export const REPLACEMENTS = {
  // The whole sentence from the list of predecessors.
  'gantt.dependentLabel': { list: ['dependsOn'] },
  // The operator with its own capitals (German nouns).
  'queryBuilder.summaryRule': { operatorLabel: ['operator'] },
  // Ordinals that agree with the weekday (`ordinalSunday` ... `ordinalSaturday`).
  'recurrenceEditor.monthlyOnWeekday': { ordinalWeekday: ['ordinal', 'weekday'] },
  'recurrenceEditor.yearlyOnWeekday': { ordinalWeekday: ['ordinal', 'weekday'] },
  // `{label}` is the number of items when several move: plural forms count them instead.
  'treeView.moved': { count: ['label'] },
};

/**
 * Sentences that English leaves empty but another language may fill, with
 * plural forms, and their placeholders. The component takes any object as a
 * sentence: an empty one is `''`, never `{ other: '' }`.
 */
export const OPTIONAL_SENTENCES = {
  'recurrenceEditor.monthlyOnLastDay': ['interval'],
  'recurrenceEditor.yearlyOnLastDay': ['interval', 'month'],
  'recurrenceEditor.yearlyOnDate': ['interval', 'date'],
};

/** The recurrence ordinals by weekday: all empty, or six phrases (first to fifth, last) for each of the seven days. */
export const ORDINAL_WEEKDAYS = ['ordinalSunday', 'ordinalMonday', 'ordinalTuesday', 'ordinalWednesday', 'ordinalThursday', 'ordinalFriday', 'ordinalSaturday'];

/** Plural texts whose component passes no count: only `other` is ever used. */
export const NO_COUNT = new Set(['kanban.addCard']);

/**
 * Plural texts whose count is never 0 (there is a conflict, a selected
 * task or a moved item): in a language whose `one` covers 0 and 1, such as Persian, it still
 * means exactly 1 here.
 */
export const NEVER_ZERO = new Set(['gantt.conflictMessage', 'gantt.deleteConfirm', 'treeView.moved']);

/**
 * Families that use their `one` form for exactly 1 in every language
 * (`getRecurrenceSummary`, see docs/site/content/locale-provider.md): `one` is
 * allowed without such a plural category. The numbers are never 0. Where
 * `one` also covers 21, as in Russian, it needs the number like any other form.
 */
export const ONE_MEANS_ONE = new Set(['recurrenceEditor']);

/**
 * Families without `=1`, because they have a plural formatter of their own:
 * every family of these packages (data-grid: `formatLocaleText` in
 * engine/locale.ts; charts: internal/message.ts) and the named ones
 * (`formatPagerText`, `formatListboxText`). The others use `formatMessage` of
 * packages/core/src/internal/dates/text.ts.
 */
export const NO_EXACT_ONE = { packages: ['charts', 'data-grid'], families: ['pager', 'listbox'] };

/** Texts that may also be one sentence per board kind, with the placeholders of each. */
export const SENTENCES = {
  'kanban.position': { withLane: ['column', 'lane', 'index', 'count'], withoutLane: ['column', 'index', 'count'] },
  'kanban.addCard': { withLane: ['column', 'lane'], withoutLane: ['column'] },
};

/**
 * Keys one English text cannot cover, because components word them
 * differently. The English pack has `undefined`: each component keeps its own
 * text, under another language's provider too. `english` lists every wording
 * and `placeholders` the ones a translation uses.
 */
export const PER_COMPONENT = {
  'barcode.emptyValue': { placeholders: [], english: ['empty value', 'PDF417 needs a value', 'DotCode needs a value'] },
  'barcode.unknownType': { placeholders: ['type'], english: ['unknown barcode type {type}', 'unknown GS1 DataBar variant {type}'] },
};

/** Every branch of the color names: hues with saturation and lightness pairs, at three opacities. */
const COLORS = [10, 30, 60, 90, 120, 170, 200, 270, 300, 335, 350].flatMap((hue) =>
  [[20, 10], [50, 30], [90, 30], [90, 50], [50, 75], [90, 90], [5, 50], [50, 3], [50, 99]].flatMap(([s, l]) => [1, 0.5, 0].map((alpha) => [{ hue, alpha, toHsl: () => ({ s, l }) }])),
);
const color = COLORS.map((args) => ({ args }));
const hue = COLORS.filter((_, i) => i % 27 === 0).map(([c]) => ({ args: [c.hue] }));
const dropdown = {
  removeValue: [{ args: ['Blue'], has: ['Blue'] }],
  // `plural`: also called with every plural category of the language as the second argument.
  selectedCount: [{ args: [5], has: ['5'], plural: true }],
  moreValues: [{ args: [5], has: ['5'] }],
  resultCount: [{ args: [5], has: ['5'], plural: true }, { args: [0, 'other'] }],
  limitReached: [{ args: [5], has: ['5'] }],
  create: [{ args: ['Blue'], has: ['Blue'] }],
};
const family = (name, samples) => Object.fromEntries(Object.entries(samples).map(([key, value]) => [`${name}.${key}`, value]));

/** Sample calls of every function text: `args`, and `has`, the arguments the sentence must contain. */
export const SAMPLES = {
  'tagGroup.remove': [{ args: ['Blue'], has: ['Blue'] }],
  'chart.moreRows': [{ args: [5], has: ['5'], plural: true }],
  'gauge.pointer': [{ args: ['Speed', 2], has: ['Speed', '2'] }],
  'rangeSelector.range': [{ args: ['May', 'June'], has: ['May', 'June'] }],
  'dialog.moved': [{ args: [{ x: 12, y: 34 }], has: ['12', '34'] }],
  'dialog.resized': [{ args: [{ width: 12, height: 34 }], has: ['12', '34'] }],
  'dialog.resizeEdge': ['top', 'bottom', 'start', 'end', 'topStart', 'topEnd', 'bottomStart', 'bottomEnd'].map((edge) => ({ args: [edge] })),
  ...family('select', dropdown),
  ...family('combobox', dropdown),
  ...family('treeSelect', dropdown),
  ...family('cascader', dropdown),
  'imageEditor.announce': ['crop', 'rotate', 'flip', 'resize', 'zoom', 'pan', 'annotation', 'filter', 'adjustment', 'frame', 'selection', 'undo', 'redo', 'reset', 'open'].flatMap((operation) => [
    { args: [operation] },
    { args: [operation, '50%'], has: ['50%'] },
  ]),
  'carousel.slideLabel': [{ args: [3, 8], has: ['3', '8'] }, { args: [3, 8, 'Photo'], has: ['3', '8', 'Photo'] }],
  'carousel.indicator': [{ args: [3, 8], has: ['3'] }, { args: [3, 8, 'Photo'], has: ['3', 'Photo'] }],
  'carousel.fraction': [{ args: [3, 8], has: ['3', '8'] }],
  'colorPicker.colorName': color,
  'colorPicker.hueName': hue,
  'colorArea.colorName': color,
  'colorSlider.hueName': hue,
  'colorSwatch.colorName': color,
  'colorSwatchPicker.colorName': color,
};

/** Built functions the English function texts repeat (they have no defaults object). */
export const BUILT_FUNCTIONS = {
  colorName: { module: 'packages/inputs/dist/color-picker/color.js', export: 'colorName' },
  hueName: { module: 'packages/inputs/dist/color-picker/color.js', export: 'hueName' },
};

/**
 * Where the families keep inline English text (registry `keys`), relative to
 * packages/<package>/src/. Families that are not listed are searched for in
 * the whole package; list one when another family of its package shares a key.
 */
export const INLINE_FILES = {
  splitButton: ['menu/SplitButton.tsx'],
  button: ['button/Button.tsx'],
  chart: ['chart/indicators.ts', 'chart/model.ts'],
  sparkline: ['sparkline/model.ts'],
  bulletChart: ['chart/BulletChart.tsx'],
  stockChart: ['stock-chart/StockChart.tsx'],
  rangeSelector: ['range-selector/RangeSelector.tsx'],
  heatMap: ['heat-map/HeatMap.tsx'],
  treeMap: ['tree-map/TreeMap.tsx'],
  sankeyChart: ['sankey-chart/SankeyChart.tsx'],
  pieChart: ['pie-chart/PieChart.tsx', 'pie-chart/Accumulation.tsx'],
  funnelChart: ['pie-chart/FunnelChart.tsx', 'pie-chart/Accumulation.tsx'],
  gauge: ['gauge/Gauge.tsx'],
  geoMap: ['geo-map/GeoMap.tsx'],
  barcode: ['barcode'],
  conversation: ['conversation/assistant.tsx'],
  textField: ['text-field/TextField.tsx'],
  maskedField: ['masked-field/MaskedField.tsx'],
  numberField: ['number-field/NumberField.tsx'],
  otpField: ['otp-field/OtpField.tsx'],
  rating: ['rating/Rating.tsx'],
  slider: ['slider/Slider.tsx'],
  signaturePad: ['signature-pad/SignaturePad.tsx'],
  colorPicker: ['color-picker'],
  colorArea: ['color-picker/ColorArea.tsx'],
  colorSlider: ['color-picker/ColorSlider.tsx'],
  colorField: ['color-picker/ColorField.tsx'],
  colorSwatch: ['color-picker/ColorSwatch.tsx'],
  colorSwatchPicker: ['color-picker/ColorSwatchPicker.tsx'],
  toaster: ['toast/Toaster.tsx'],
  message: ['message'],
  alertDialog: ['dialog/AlertDialog.tsx', 'internal/confirm.tsx'],
};

const KIND = { code: 'text[t.kind] ?? t.kind', english: (key) => key };
const TYPE = { code: 'ownText?.[t] ?? t', english: (key) => key };
/**
 * Inline English that is not a plain `key: 'text'` or `key ?? 'text'`: the
 * code that makes it, which must still be there, and the English text it
 * stands for (omitted for functions, which the code spells out).
 */
export const INLINE_CODE = {
  'tagGroup.remove': { code: '((label: string) => `Remove ${label}`)' },
  'chart.seriesSummary': {
    code: "`{series}: {count} point${s.count === 1 ? '' : 's'}, minimum {min}, maximum {max}, {trend}.`",
    english: () => ({ one: '{series}: {count} point, minimum {min}, maximum {max}, {trend}.', other: '{series}: {count} points, minimum {min}, maximum {max}, {trend}.' }),
  },
  'chart.linear': KIND,
  'chart.exponential': KIND,
  'chart.logarithmic': KIND,
  'chart.polynomial': KIND,
  'chart.power': KIND,
  'chart.movingAverage': KIND,
  'chart.indicatorPeriod': { code: "named('Period', '{period}'", english: () => '{name} {period}' },
  'chart.indicatorBand': { code: "named('Band', 'band')", english: () => '{name} band' },
  'chart.indicatorHistogram': { code: "named('Histogram', 'histogram')", english: () => '{name} histogram' },
  'chart.indicatorSignal': { code: "named('Signal', 'signal')", english: () => '{name} signal' },
  'chart.indicatorK': { code: "named('K', '%K')", english: () => '{name} %K' },
  'chart.indicatorD': { code: "named('D', '%D')", english: () => '{name} %D' },
  'sparkline.summary': {
    code: "`Sparkline, {count} point${s.count === 1 ? '' : 's'}, minimum {min}, maximum {max}, first {first}, last {last}, {trend}`",
    english: () => ({
      one: 'Sparkline, {count} point, minimum {min}, maximum {max}, first {first}, last {last}, {trend}',
      other: 'Sparkline, {count} points, minimum {min}, maximum {max}, first {first}, last {last}, {trend}',
    }),
  },
  'stockChart.candle': TYPE,
  'stockChart.ohlc': TYPE,
  'stockChart.hilo': TYPE,
  'stockChart.line': TYPE,
  'stockChart.area': TYPE,
  'stockChart.column': TYPE,
  'rangeSelector.range': { code: '(a: string, b: string) => `${a} to ${b}`' },
  ...Object.fromEntries(
    [['summary', ''], ['summaryPath', ' of {path}']].map(([key, path]) => [
      `treeMap.${key}`,
      {
        code: "`{chart}${currentPath.length ? ' of {path}' : ''}, {count} item${current.children.length === 1 ? '' : 's'}, total {total}.`",
        english: () => ({ one: `{chart}${path}, {count} item, total {total}.`, other: `{chart}${path}, {count} items, total {total}.` }),
      },
    ]),
  ),
  'gauge.pointer': { code: '(gauge: string, n: number) => `${gauge} pointer ${n}`' },
  'barcode.invalidBarcode': { code: "`Invalid ${qr ? 'QR code' : 'barcode'}: {reason}`", english: () => 'Invalid barcode: {reason}' },
  'barcode.invalidQRCode': { code: "`Invalid ${qr ? 'QR code' : 'barcode'}: {reason}`", english: () => 'Invalid QR code: {reason}' },
  'textSuggest.acceptHint': { code: "DEFAULT_ACCEPT_HINT = 'Tab to accept'", english: () => 'Tab to accept' },
  'dialog.moved': { code: '`Moved to ${next.x}, ${next.y}`' },
  'dialog.resized': { code: '`Resized to ${size.width} by ${size.height}`' },
  'dialog.resizeEdge': { code: "`${o.localeText?.resize ?? 'Resize'} (${edge.replace(/[A-Z]/, (c) => ` ${c.toLowerCase()}`)})`" },
  // AlertDialog passes the key to its Button, whose own text it replaces.
  'alertDialog.loading': { code: 'loadingLabel: localeText?.loading', english: () => 'Loading' },
};
