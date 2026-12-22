// Stacking:
// normal and percent stacks per stack group, positive and negative values
// stacked separately (diverging stacks), and per-index totals for stack
// labels. `stack` takes aligned value columns (one per series, same length);
// `stackByX` aligns the columns by x first.

export type StackMode = 'normal' | 'percent';

export interface StackInput {
  readonly id: string;
  readonly values: ArrayLike<number>;
  /** Series with the same group stack together. */
  readonly group?: string | undefined;
  readonly mode: StackMode;
}

export interface StackedSeries {
  readonly id: string;
  /** Lower edge per index (NaN where the value is missing). */
  readonly y0: Float64Array;
  /** Upper edge per index. */
  readonly y1: Float64Array;
}

export interface StackResult {
  readonly series: ReadonlyMap<string, StackedSeries>;
  /** Positive and negative totals per group and index (before percent scaling). */
  readonly totals: ReadonlyMap<string, StackTotals>;
}

export interface StackTotals {
  readonly positive: Float64Array;
  readonly negative: Float64Array;
  /** The drawn ends of the stack: the totals, scaled to 100 in a percent stack. */
  readonly top: Float64Array;
  readonly bottom: Float64Array;
}

/**
 * Rows shared by several x columns: points with the same x (and the same
 * occurrence of it) share a row, in ascending x. `at(column, row)` is the
 * point index, or -1. Columns that repeat the longest one keep their order.
 */
export function alignByX(columns: readonly ArrayLike<number>[]): { readonly length: number; readonly at: (column: number, row: number) => number } {
  const ref = columns.reduce((a, b) => (b.length > a.length ? b : a), [] as ArrayLike<number>);
  const same = (c: ArrayLike<number>) => {
    if (c !== ref) for (let i = 0; i < c.length; i++) if (!Object.is(c[i], ref[i])) return false;
    return true;
  };
  if (columns.every(same)) return { length: ref.length, at: (k, row) => (row < (columns[k] as ArrayLike<number>).length ? row : -1) };
  // Merge of the sorted columns; a missing x sorts last.
  const key = (c: ArrayLike<number>, i: number) => (Number.isNaN(c[i]) ? Number.POSITIVE_INFINITY : (c[i] as number));
  const total = columns.reduce((t, c) => t + c.length, 0);
  const lists = columns.map((c) => ({ c, order: Array.from(c, (_, i) => i).sort((a, b) => key(c, a) - key(c, b)), head: 0, rows: new Int32Array(total).fill(-1) }));
  let length = 0;
  for (;;) {
    let x = Number.NaN;
    for (const l of lists) if (l.head < l.order.length) {
      const v = key(l.c, l.order[l.head] as number);
      if (!(x <= v)) x = v;
    }
    if (Number.isNaN(x)) break;
    for (const l of lists) if (l.head < l.order.length && key(l.c, l.order[l.head] as number) === x) l.rows[length] = l.order[l.head++] as number;
    length++;
  }
  return { length, at: (k, row) => lists[k]?.rows[row] ?? -1 };
}

/** `stack` for series with their own x columns: values stack at equal x, not at equal index. `x` is the x of each totals index. */
export function stackByX(inputs: readonly (StackInput & { readonly x: ArrayLike<number> })[]): StackResult & { readonly x: Float64Array } {
  const rows = alignByX(inputs.map((s) => s.x));
  const x = new Float64Array(rows.length).fill(Number.NaN);
  const columns = inputs.map((s, k) => {
    const values = new Float64Array(rows.length).fill(Number.NaN);
    for (let r = 0; r < rows.length; r++) {
      const i = rows.at(k, r);
      if (i < 0) continue;
      x[r] = s.x[i] as number;
      values[r] = s.values[i] as number;
    }
    return { ...s, values };
  });
  const result = stack(columns, rows.length);
  const series = new Map<string, StackedSeries>();
  inputs.forEach((s, k) => {
    const v = result.series.get(s.id) as StackedSeries;
    const y0 = new Float64Array(s.x.length).fill(Number.NaN);
    const y1 = new Float64Array(s.x.length).fill(Number.NaN);
    for (let r = 0; r < rows.length; r++) {
      const i = rows.at(k, r);
      if (i < 0) continue;
      y0[i] = v.y0[r] as number;
      y1[i] = v.y1[r] as number;
    }
    series.set(s.id, { id: s.id, y0, y1 });
  });
  return { series, totals: result.totals, x };
}

export function stack(inputs: readonly StackInput[], length: number): StackResult {
  const groups = new Map<string, StackInput[]>();
  for (const input of inputs) {
    const key = `${input.group ?? ''}\u0000${input.mode}`;
    let list = groups.get(key);
    if (!list) groups.set(key, (list = []));
    list.push(input);
  }
  const series = new Map<string, StackedSeries>();
  const totals = new Map<string, StackTotals>();
  for (const [key, list] of groups) {
    const positive = new Float64Array(length);
    const negative = new Float64Array(length);
    for (const s of list) {
      for (let i = 0; i < length; i++) {
        const v = s.values[i] as number;
        if (!Number.isFinite(v)) continue;
        if (v >= 0) positive[i] = (positive[i] as number) + v;
        else negative[i] = (negative[i] as number) + v;
      }
    }
    const percent = list[0]?.mode === 'percent';
    const upPos = new Float64Array(length);
    const upNeg = new Float64Array(length);
    for (const s of list) {
      const y0 = new Float64Array(length);
      const y1 = new Float64Array(length);
      for (let i = 0; i < length; i++) {
        const raw = s.values[i] as number;
        if (!Number.isFinite(raw)) {
          y0[i] = Number.NaN;
          y1[i] = Number.NaN;
          continue;
        }
        const total = (positive[i] as number) - (negative[i] as number);
        const v = percent ? (total === 0 ? 0 : (raw / total) * 100) : raw;
        if (v >= 0) {
          y0[i] = upPos[i] as number;
          upPos[i] = (upPos[i] as number) + v;
          y1[i] = upPos[i] as number;
        } else {
          y0[i] = upNeg[i] as number;
          upNeg[i] = (upNeg[i] as number) + v;
          y1[i] = upNeg[i] as number;
        }
      }
      series.set(s.id, { id: s.id, y0, y1 });
    }
    totals.set(key.split('\u0000')[0] as string, { positive, negative, top: upPos, bottom: upNeg });
  }
  return { series, totals };
}
