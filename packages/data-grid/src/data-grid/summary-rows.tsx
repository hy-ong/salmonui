'use client';

// Free-form summary rows (the `summary` grid prop): sticky rows below the
// header (`position: 'top'`) or at the bottom of the viewport, under the
// aggregate footer.

import { memo, useSyncExternalStore, type ReactNode } from 'react';
import type { CompiledColumn } from '@salmonui/data-grid/engine';
import { columnWidthStyle, joinClass } from './Cell.js';
import type { DataGridSummary, DataGridSummaryCell, DataGridSummaryRow } from './chrome-types.js';
import { useDataGridInstance, useDataGridRender, useEngineSelector } from './context.js';
import { centerZone } from './fixed-zone.js';
import type { DataGridInstance } from './instance.js';
import { widthVar, type ColumnView } from './layout.js';
import { dataErrorView } from './view-events.js';

type Position = 'top' | 'bottom';

const NO_ROWS: readonly never[] = [];
const NO_SUMMARY: readonly DataGridSummaryRow[] = [];

interface PageRows {
  readonly snapshot: unknown;
  readonly rows: readonly unknown[];
}
const pages = new WeakMap<object, PageRows>();

/** The current page's data rows; the same array while its rows are the same. */
function pageRows<Row>(instance: DataGridInstance<Row>): readonly Row[] {
  const engine = instance.engine;
  const snapshot = engine.getSnapshot();
  const last = pages.get(instance);
  if (last?.snapshot === snapshot) return last.rows as readonly Row[];
  const rows: Row[] = [];
  for (let i = 0; i < snapshot.rows.count; i++) {
    const id = engine.getRowIdAt(i);
    if (id === undefined || engine.getRowSnapshot(id)?.kind !== 'data') continue;
    const row = engine.getRow(id);
    if (row !== undefined) rows.push(row);
  }
  const same = last !== undefined && rows.length === last.rows.length && rows.every((row, i) => row === last.rows[i]);
  const next: PageRows = { snapshot, rows: same ? last.rows : rows };
  pages.set(instance, next);
  return next.rows as readonly Row[];
}

function rowsAt(summary: readonly DataGridSummaryRow[], position: Position): readonly DataGridSummaryRow[] {
  return summary.filter((row) => (row.position ?? 'bottom') === position);
}

/** `top,bottom` row counts, for `aria-rowcount`, sticky offsets and the body extent: a string, so the grid view re-renders only when one changes. */
export function summaryCounts(instance: DataGridInstance<unknown>, summary: DataGridSummary<unknown> | undefined): string {
  const rows = typeof summary === 'function' ? summary({ rows: pageRows(instance) }) : (summary ?? NO_SUMMARY);
  return `${rowsAt(rows, 'top').length},${rowsAt(rows, 'bottom').length}`;
}

function matches<Row>(cell: DataGridSummaryCell, column: CompiledColumn<Row>): boolean {
  return cell.field === column.columnId || cell.field === column.field;
}

/** Cells of one zone; a span stops at the zone end and at a fixed column. */
function zoneCells<Row>(
  cells: readonly DataGridSummaryCell[],
  columns: readonly CompiledColumn<Row>[],
  base: number,
  fixed: ReadonlySet<string> | undefined,
): { nodes: ReactNode[]; owners: CompiledColumn<Row>[]; spanned: boolean } {
  const nodes: ReactNode[] = [];
  const owners: CompiledColumn<Row>[] = [];
  let spanned = false;
  for (let i = 0; i < columns.length; ) {
    const column = columns[i] as CompiledColumn<Row>;
    const def = cells.find((cell) => matches(cell, column));
    let span = 1;
    if (def && !fixed?.has(column.columnId)) {
      const wanted = Math.max(1, Math.floor(def.colSpan ?? 1));
      while (span < wanted && i + span < columns.length && !fixed?.has((columns[i + span] as CompiledColumn<Row>).columnId)) span++;
    }
    if (span > 1) spanned = true;
    const style =
      span > 1
        ? { width: `calc(${columns.slice(i, i + span).map((c) => `var(${widthVar(c.leafIndex)})`).join(' + ')})` }
        : columnWidthStyle(column as CompiledColumn<unknown>);
    owners.push(column);
    nodes.push(
      <div
        key={column.columnId}
        role="gridcell"
        aria-colindex={base + i}
        aria-colspan={span > 1 ? span : undefined}
        className={joinClass('salmon-data-grid-cell', 'salmon-data-grid-summary-cell', def?.className)}
        style={style}
        data-column-id={column.columnId}
        data-align={def?.align ?? (column.def.align === 'end' || column.def.align === 'center' ? column.def.align : undefined)}
      >
        {def?.content}
      </div>,
    );
    i += span;
  }
  return { nodes, owners, spanned };
}

function summaryCells<Row>(instance: DataGridInstance<Row>, view: ColumnView<Row>, row: DataGridSummaryRow): ReactNode {
  const { cells } = row;
  const fixed = view.fixed;
  const leftCount = view.left.length;
  const all = instance.engine.getSnapshot().columns.center as unknown as readonly CompiledColumn<Row>[];
  // A spanned center row renders every center column, so a span that starts
  // outside the rendered slice stays correct under column virtualization.
  const full = zoneCells(cells, all, leftCount + 1, fixed?.ids);
  let center: ReactNode;
  if (full.spanned) {
    const unsliced = { left: view.left, fixed: fixed ? { lead: [], trail: [], ids: fixed.ids } : undefined };
    center = (
      <div className="salmon-data-grid-summary-full">{centerZone(unsliced, full.nodes, full.owners)}</div>
    );
  } else {
    const slice = zoneCells(cells, view.center, leftCount + view.centerStart + 1, fixed?.ids);
    center = centerZone(view, slice.nodes, slice.owners, (column, colIndex) => zoneCells(cells, [column], colIndex, fixed?.ids).nodes[0]);
  }
  return (
    <>
      {view.indent > 0 ? <div className="salmon-data-grid-indent" aria-hidden="true" /> : null}
      {leftCount > 0 ? <div className="salmon-data-grid-pin salmon-data-grid-pin--left" data-frozen-edge="start">{zoneCells(cells, view.left, 1, undefined).nodes}</div> : null}
      {center}
      {view.right.length > 0 ? <div className="salmon-data-grid-pin salmon-data-grid-pin--right" data-frozen-edge="end">{zoneCells(cells, view.right, leftCount + view.centerCount + 1, undefined).nodes}</div> : null}
    </>
  );
}

function DataGridSummaryRowsImpl({ position, summary }: { readonly position: Position; readonly summary: DataGridSummary<unknown> }) {
  const instance = useDataGridInstance<unknown>();
  const render = useDataGridRender<unknown>();
  const layout = instance.layout;
  const view = useSyncExternalStore(layout.subscribe, layout.getColumnView, layout.getServerColumnView);
  // Page rows are read (and subscribed to) only by the function form.
  const data = useEngineSelector(instance, () => (typeof summary === 'function' ? pageRows(instance) : NO_ROWS));
  const rows = rowsAt(typeof summary === 'function' ? summary({ rows: data }) : summary, position);
  const rowCount = useEngineSelector(instance, (s) => s.rows.count);
  const errorBar = useEngineSelector(instance, dataErrorView) === 'bar';
  if (!rows.length) return null;
  // `render.headerRows` includes the top summary rows and `render.footerRows` the bottom ones.
  const first =
    position === 'top'
      ? render.headerRows - rows.length + 1
      : render.headerRows + rowCount + (errorBar ? 1 : 0) + render.footerRows - rows.length + 1;
  return (
    <div role="rowgroup" className={`salmon-data-grid-summary salmon-data-grid-summary--${position}`}>
      {rows.map((row, i) => (
        <div key={row.id ?? i} role="row" aria-rowindex={first + i} className={joinClass('salmon-data-grid-row', 'salmon-data-grid-summary-row', row.className)}>
          {summaryCells(instance, view, row)}
        </div>
      ))}
    </div>
  );
}

/** Sticky summary rows of one position. */
export const DataGridSummaryRows = memo(DataGridSummaryRowsImpl);
