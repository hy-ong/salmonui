// Text catalog of the pivot parts: every visible and assistive
// string, plain JSON with `{param}` templates (plural forms where a message
// has a `{count}`), overridable with `localeText`.

import { formatMessage, type LocaleMessage } from '@salmonui/core/internal/dates/text';
import { ENGINE_LABELS } from '@salmonui/pivot-table/engine';
import type { PIVOT_DEFAULT_LOCALE_TEXT } from './default-text.js';

/** English text of the table, its parts and the export; `default-text.ts` adds the text of the dialogs, which load lazily. */
export const PIVOT_TABLE_TEXT = {
  rowLabels: 'Row labels',
  grandTotal: 'Grand total',
  subtotal: '{label} total',
  expand: 'Expand {label}',
  collapse: 'Collapse {label}',
  loading: 'Computing the pivot table',
  empty: 'No data',
  pivotTable: 'Pivot table',
  fieldList: 'Field list',
  fields: 'Fields',
  searchFields: 'Search fields',
  rows: 'Rows',
  columns: 'Columns',
  values: 'Values',
  filters: 'Filters',
  valuesItem: 'Values',
  dropHere: 'Drop a field here',
  apply: 'Apply',
  cancel: 'Cancel',
  close: 'Close',
  ok: 'OK',
  deferUpdate: 'Defer layout update',
  moveTo: 'Move to {axis}',
  removeField: 'Remove from report',
  moveUp: 'Move up',
  moveDown: 'Move down',
  sortAsc: 'Sort ascending',
  sortDesc: 'Sort descending',
  sortByValue: 'Sort rows by {label}',
  sortNone: 'Original order',
  filter: 'Filter',
  clearFilter: 'Clear filter',
  aggregate: 'Summarize values by',
  aggregateOf: '{aggregate} of {field}',
  fieldMenu: '{field} options',
  memberEditor: 'Filter {field}',
  searchMembers: 'Search members',
  selectAll: 'Select all',
  members: '{count} members',
  noMembers: 'No matching members',
  include: 'Include',
  exclude: 'Exclude',
  labelFilter: 'Label filter',
  valueFilter: 'Value filter',
  calculatedField: 'Calculated field',
  calculatedFieldName: 'Name',
  formula: 'Formula',
  formulaHelp: 'Reference measures as "Sum(Amount)"; operators + - * / and IF, AND, OR, NOT, ABS, MIN, MAX, ROUND.',
  addCalculatedField: 'Add calculated field',
  removeCalculatedField: 'Remove calculated field',
  numberFormat: 'Number formatting',
  formatStyle: 'Style',
  decimals: 'Decimal places',
  useGrouping: 'Use 1000 separator',
  currency: 'Currency',
  conditionalFormat: 'Conditional formatting',
  addRule: 'Add condition',
  removeRule: 'Remove condition',
  measure: 'Measure',
  allMeasures: 'All values',
  operator: 'Condition',
  value: 'Value',
  value2: 'and',
  tone: 'Style',
  grouping: 'Grouping',
  group: 'Group',
  ungroup: 'Ungroup',
  groupStart: 'Starting at',
  groupEnd: 'Ending at',
  groupInterval: 'Interval',
  groupDateParts: 'Group by',
  drillThrough: 'Details: {row}, {column}',
  drillRows: '{count} rows',
  drillTruncated: 'Showing the first {count} rows',
  toolbar: 'Pivot table toolbar',
  totals: 'Totals',
  subtotals: 'Subtotals',
  grandTotals: 'Grand totals',
  showBoth: 'Show rows and columns',
  showRows: 'Rows only',
  showColumns: 'Columns only',
  showNone: 'Do not show',
  formatting: 'Formatting',
  export: 'Export',
  exportExcel: 'Excel',
  exportCsv: 'CSV',
  exportPdf: 'PDF',
  print: 'Print',
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  layout: 'Layout',
  compact: 'Compact',
  tabular: 'Tabular',
  more: 'More',
  columnPage: 'Column page {page} of {count}',
  previousColumns: 'Previous columns',
  nextColumns: 'Next columns',
  ...ENGINE_LABELS,
  aggregateSum: 'Sum',
  aggregateProduct: 'Product',
  aggregateCount: 'Count',
  aggregateDistinctCount: 'Distinct count',
  aggregateMin: 'Min',
  aggregateMax: 'Max',
  aggregateAverage: 'Average',
  aggregateMedian: 'Median',
  aggregatePopulationStdev: 'Population StDev',
  aggregateSampleStdev: 'Sample StDev',
  aggregatePopulationVar: 'Population Var',
  aggregateSampleVar: 'Sample Var',
  aggregateCustom: 'Custom',
} as const;

export type PivotLocaleTextKey = keyof typeof PIVOT_DEFAULT_LOCALE_TEXT;

/** Messages with a count: a template, or plural forms chosen for the `locale`. */
type PivotCountKey = 'members' | 'drillRows' | 'drillTruncated' | 'columnPage' | 'formulaArguments' | 'formulaArgumentRange';

export type PivotLocaleText = { [K in PivotLocaleTextKey]?: K extends PivotCountKey ? LocaleMessage : string };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly pivotTable?: PivotLocaleText | undefined;
  }
}

/** Text lookup with plural forms (by `count`) and `{param}` substitution. */
export type PivotText<K extends PivotLocaleTextKey = keyof typeof PIVOT_TABLE_TEXT> = (key: K, params?: Readonly<Record<string, string | number>>) => string;

export function createText<K extends PivotLocaleTextKey = keyof typeof PIVOT_TABLE_TEXT>(overrides: PivotLocaleText | undefined, locale?: string, defaults: Readonly<Record<K, string>> = PIVOT_TABLE_TEXT as never): PivotText<K> {
  return (key, params) => formatMessage(overrides?.[key] ?? defaults[key], params, locale);
}

/** Suffix of an option key: ``text(`operator${keySuffix(op)}`)`` reads `operatorNotEqual`. */
export const keySuffix = <T extends string>(value: T): Capitalize<T> => (value.charAt(0).toUpperCase() + value.slice(1)) as Capitalize<T>;
