'use client';

// Pager filter status:
// with the filter row (`filtering.ui: 'row'`) and
// `filtering.showStatus` (default true), the default pager shows the applied
// filters as "Filtered by Customer: Contains ann; Amount: Greater than 50".
// The message lives in the pager only: a grid without a
// pager shows none. Every applied condition is listed, whatever set it (the
// filter row, a menu, a method or `filtering.filters`); nested groups are
// flattened. Values read as the column shows them in a cell (cellText). The
// text renders on the server (initial filters) and re-renders only when the
// filter list, the columns, the catalog, the locale or the time zone change.

import type { ColumnSnapshot, CompiledColumn, FilterEntry, Json } from '@salmonui/data-grid/engine';
import { memo, useMemo } from 'react';
import { useEngineSelector, useDataGridInstance, useDataGridText } from './context.js';
import { NO_VALUE_OPERATORS, operatorLabel, valueTypeOf } from './filter-ui.js';
import type { DataGridText } from './locale-text.js';

/** Values of an `in` / `notIn` list shown before the ellipsis. */
const MAX_LISTED_VALUES = 5;

// `filterStatusEnabled` lives in query-config.ts: the grid reads it on every render, while this module
// (the status text and line) loads with the pager.

/** Operators whose value on a text column is a whole cell value (shown as the cell shows it), not typed text. */
const CELL_VALUE_OPERATORS: ReadonlySet<string> = new Set(['equal', 'notEqual', 'in', 'notIn']);
const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

/** A time on calendar day `y-m-d` in `timeZone` (undefined: the runtime zone), so a date format shows that day. */
function dayInZone(y: number, m: number, d: number, timeZone: string | undefined): Date {
  // Noon UTC is that day from 12 hours behind UTC to 11 ahead of it; midnight UTC from 12 to 14 ahead.
  const noon = new Date(Date.UTC(y, m - 1, d, 12));
  const day = new Intl.DateTimeFormat('en-US', { timeZone, day: 'numeric' }).format(noon);
  return Number(day) === d ? noon : new Date(Date.UTC(y, m - 1, d));
}

/**
 * Display text of one filter value, as the column shows it in a cell: its
 * `valueFormatter` or `format` (number and date formats in the grid
 * locale), the catalog `true` / `false` of a boolean column. Text typed for
 * a text operator (`contains`, `startsWith`, `like`, ...) is shown as typed.
 */
function cellText(column: CompiledColumn<unknown>, operator: string, value: Json, text: DataGridText, timeZone: string | undefined): string {
  if (value === null) return '';
  if (valueTypeOf(column) === 'string' && !CELL_VALUE_OPERATORS.has(operator)) return String(value);
  const def = column.def;
  if (column.type === 'boolean' && typeof value === 'boolean' && def.format === undefined && def.valueFormatter === undefined) return text(value ? 'true' : 'false');
  // A date column's `YYYY-MM-DD` value is a calendar day: format that day, whatever the zone.
  const day = column.type === 'date' && typeof value === 'string' ? DATE_ONLY.exec(value) : null;
  const zone = column.format?.kind === 'date' ? (column.format.options.timeZone ?? timeZone) : timeZone;
  // No row: the value is not a cell's (as group captions and aggregates format theirs).
  return column.formatter(day ? dayInZone(Number(day[1]), Number(day[2]), Number(day[3]), zone) : value, undefined as never);
}

function valueText(column: CompiledColumn<unknown> | undefined, operator: string, value: Json, text: DataGridText, timeZone: string | undefined): string {
  if (NO_VALUE_OPERATORS.has(operator)) return '';
  const one = (v: Json): string => {
    const out = column ? cellText(column, operator, v, text, timeZone) : v === null ? '' : String(v);
    return out === '' ? text('blank') : out;
  };
  if (!Array.isArray(value)) return one(value);
  if (operator === 'between') return value.map(one).join(' – ');
  const shown = value.slice(0, MAX_LISTED_VALUES).map(one).join(', ');
  return value.length > MAX_LISTED_VALUES ? `${shown}, …` : shown;
}

/** The status message of the applied filters, or '' when none apply. */
export function filterStatusText(filters: readonly FilterEntry[], columns: ColumnSnapshot<unknown>, text: DataGridText, timeZone?: string): string {
  const parts: string[] = [];
  const visit = (entries: readonly FilterEntry[]): void => {
    for (const entry of entries) {
      if (entry.kind === 'group') visit(entry.filters);
      else {
        const column = columns.byId.get(entry.columnId);
        const { columnId, operator } = entry;
        parts.push(text('filterStatusCondition', { column: column?.headerText ?? columnId, operator: operatorLabel(text, operator), value: valueText(column, operator, entry.value, text, timeZone) }).trim());
      }
    }
  };
  visit(filters);
  return parts.length ? text('filterStatus', { conditions: parts.join(text('filterStatusSeparator')) }) : '';
}

/** The filter status line of the default pager (`.salmon-data-grid-pager__filter-status`). */
export const DataGridFilterStatus = memo(function DataGridFilterStatus() {
  const instance = useDataGridInstance<unknown>();
  const text = useDataGridText();
  const filters = useEngineSelector(instance, (s) => s.query.filters);
  const columns = useEngineSelector(instance, (s) => s.columns);
  // The values are formatted in the grid locale and time zone.
  const locale = useEngineSelector(instance, (s) => s.locale);
  const timeZone = instance.props.timeZone;
  // `locale` is not an argument: the column formatters read it from the engine.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const status = useMemo(() => filterStatusText(filters, columns, text, timeZone), [filters, columns, text, locale, timeZone]);
  if (!status) return null;
  return (
    <div className="salmon-data-grid-pager__filter-status" data-filter-status="">
      {status}
    </div>
  );
});
