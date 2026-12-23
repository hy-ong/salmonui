// The data rows of the current page (`renderTitle`, `renderFooter`, the
// function form of `summary`). Read once per row model: the engine makes a new
// one only when the data or the query changes the rows, not on scroll,
// selection, focus or column changes.

import type { DataGridInstance } from './instance.js';

interface PageRows {
  readonly model: unknown;
  readonly rows: readonly unknown[];
}
const pages = new WeakMap<object, PageRows>();

/** The current page's data rows; the same array while its rows are the same. */
export function pageRows<Row>(instance: DataGridInstance<Row>): readonly Row[] {
  const engine = instance.engine;
  const model = engine.getSnapshot().rows;
  const last = pages.get(instance);
  if (last?.model === model) return last.rows as readonly Row[];
  const rows: Row[] = [];
  for (let i = 0; i < model.count; i++) {
    const id = engine.getRowIdAt(i);
    if (id === undefined || engine.getRowSnapshot(id)?.kind !== 'data') continue;
    const row = engine.getRow(id);
    if (row !== undefined) rows.push(row);
  }
  const same = last !== undefined && rows.length === last.rows.length && rows.every((row, i) => row === last.rows[i]);
  const next: PageRows = { model, rows: same ? last.rows : rows };
  pages.set(instance, next);
  return next.rows as readonly Row[];
}
