// The relation of a child grid whose rows are an array. The array itself carries
// it (a weak map, not a prop), so the child `DataGrid` keeps syncing `data` as an
// array while its writes stamp added rows like `createChildDataSource`. Kept
// apart from detail.tsx: the instance reads it without the `detail` feature code.

import type { WriteRequest } from '@salmonui/data-grid/engine';

/** Fills the relation field of the added rows of a write. */
type Stamp = (request: WriteRequest<unknown>) => WriteRequest<unknown>;

const stamps = new WeakMap<object, Stamp>();

export function setChildRelation(rows: readonly unknown[], stamp: Stamp): void {
  stamps.set(rows, stamp);
}

export function hasChildRelation(rows: readonly unknown[] | undefined): boolean {
  return rows !== undefined && stamps.has(rows);
}

export function withChildRelation<Row>(rows: object | undefined, request: WriteRequest<Row>): WriteRequest<Row> {
  const stamp = rows && stamps.get(rows);
  return stamp ? (stamp(request as WriteRequest<unknown>) as WriteRequest<Row>) : request;
}
