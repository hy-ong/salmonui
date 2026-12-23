// Column headings that cover the following headings (`column.headerColSpan`).
// The covered columns are named by the current order of the `columns` prop: a
// span of 3 covers the next two columns there, and only while they directly
// follow the heading in its pin zone, in any order. A covered column that is hidden, moved away or
// pinned elsewhere drops out, and a column that gets in between ends the
// span, so a heading never covers a column it was not defined for.

import type { ColumnId, ColumnSnapshot, CompiledColumn } from '@salmonui/data-grid/engine';
import type { DataGridSpanColumn } from './chrome-types.js';

/**
 * Position of a leaf in the `columns` prop, written on its engine definition by the column resolver. A reordered prop
 * keeps the compiled columns (`columns.setOrder`), so `leafIndex` stays the position of the first definition.
 */
export const PROP_POSITION: unique symbol = Symbol('position');

function positionOf<Row>(column: CompiledColumn<Row>): number {
  return (column.def as { readonly [PROP_POSITION]?: number })[PROP_POSITION] ?? column.leafIndex;
}

/** Number of `leaves` the heading at `i` covers, itself included. `leaves` is one pin zone, or the rendered part of it. */
export function headerSpanAt<Row>(leaves: readonly CompiledColumn<Row>[], i: number, fixed?: ReadonlySet<ColumnId>): number {
  const column = leaves[i] as CompiledColumn<Row>;
  const wanted = (column.def as DataGridSpanColumn<Row>).headerColSpan ?? 1;
  if (!(wanted > 1) || fixed?.has(column.columnId)) return 1;
  const parent = column.path[column.depth - 1];
  let end = i + 1;
  for (; end < leaves.length; end++) {
    const next = leaves[end] as CompiledColumn<Row>;
    const distance = positionOf(next) - positionOf(column);
    if (distance < 1 || distance >= wanted || next.depth !== column.depth || next.path[next.depth - 1] !== parent || fixed?.has(next.columnId)) break;
  }
  return end - i;
}

interface HeaderSpans {
  /** Covered column to the column whose heading covers it. */
  readonly owners: ReadonlyMap<ColumnId, ColumnId>;
  /** Column whose heading covers others to the covered columns, itself first. */
  readonly blocks: ReadonlyMap<ColumnId, readonly ColumnId[]>;
}

const plans = new WeakMap<object, HeaderSpans | null>();

/** Header spans of a column snapshot; null when no heading spans. */
export function headerSpans<Row>(columns: ColumnSnapshot<Row>): HeaderSpans | null {
  const cached = plans.get(columns);
  if (cached !== undefined) return cached;
  const owners = new Map<ColumnId, ColumnId>();
  const blocks = new Map<ColumnId, readonly ColumnId[]>();
  const fixed = columns.fixed.length ? new Set(columns.fixed.map((c) => c.columnId)) : undefined;
  for (const zone of [columns.left, columns.center, columns.right]) {
    for (let i = 0; i < zone.length; ) {
      const span = headerSpanAt(zone, i, fixed);
      if (span > 1) {
        const ids = zone.slice(i, i + span).map((c) => c.columnId);
        const owner = ids[0] as ColumnId;
        blocks.set(owner, ids);
        for (const id of ids.slice(1)) owners.set(id, owner);
      }
      i += span;
    }
  }
  const plan = blocks.size ? { owners, blocks } : null;
  plans.set(columns, plan);
  return plan;
}

/** After a reorder of the `columns` prop, which may leave the snapshot as it is: plans the spans again. True when a heading spans or did. */
export function renewHeaderSpans<Row>(columns: ColumnSnapshot<Row>): boolean {
  const before = plans.get(columns);
  plans.delete(columns);
  return Boolean(before) || headerSpans(columns) !== null;
}

/** The column whose heading stands for `columnId`: itself, or the one that covers it. */
export function headingOf<Row>(columns: ColumnSnapshot<Row>, columnId: ColumnId): ColumnId {
  return headerSpans(columns)?.owners.get(columnId) ?? columnId;
}

/** The columns under a heading, itself first. */
export function headerBlockOf<Row>(columns: ColumnSnapshot<Row>, columnId: ColumnId): readonly ColumnId[] {
  return headerSpans(columns)?.blocks.get(columnId) ?? [columnId];
}

/**
 * Widths of a heading's columns when together they become `total` px wide: in proportion to `widths`, in whole px.
 * A column at its `minWidth` or `maxWidth` keeps it and the others share the rest.
 */
export function shareWidth<Row>(columns: readonly CompiledColumn<Row>[], widths: readonly number[], total: number): number[] {
  const out = widths.slice();
  let active = widths.map((_, i) => i);
  let rest = total;
  while (active.length > 0) {
    const base = active.reduce((sum, i) => sum + (widths[i] as number), 0);
    let over = 0;
    const offs = active.map((i) => {
      const { min, max } = (columns[i] as CompiledColumn<Row>).width;
      const share = (rest * (widths[i] as number)) / base;
      const off = (out[i] = Math.min(Math.max(share, min, 1), max)) - share;
      over += off;
      return off;
    });
    if (over === 0) break;
    // The side that takes more keeps its limit; the others are shared again.
    active = active.filter((i, k) => {
      if ((offs[k] as number) * over <= 0) return true;
      rest -= out[i] as number;
      return false;
    });
  }
  // Whole px that add up: each column ends at its rounded edge.
  let edge = 0;
  return out.map((width) => {
    const start = Math.round(edge);
    edge += width;
    return Math.round(edge) - start;
  });
}

/** A rendered center range grown so that no spanning heading is cut: the covered cells have no heading of their own to render. */
export function wholeHeadings<Row>(columns: ColumnSnapshot<Row>, start: number, end: number): readonly [number, number] {
  const plan = headerSpans(columns);
  const { center } = columns;
  if (!plan || start >= end) return [start, end];
  const indexOf = (id: ColumnId | undefined): number => center.findIndex((c) => c.columnId === id);
  const owner = plan.owners.get((center[start] as CompiledColumn<Row>).columnId);
  const last = headingOf(columns, (center[end - 1] as CompiledColumn<Row>).columnId);
  const block = plan.blocks.get(last);
  return [owner === undefined ? start : indexOf(owner), block ? Math.max(end, indexOf(block[block.length - 1]) + 1) : end];
}
