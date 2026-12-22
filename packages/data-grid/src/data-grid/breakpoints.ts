// `column.visibleFrom`: viewport breakpoints, read with `matchMedia` after
// mount only (server and hydration render every column).

import type { DataGridChromeColumn } from './chrome-types.js';
import type { DataGridColumn } from './types.js';

export type Breakpoint = NonNullable<DataGridChromeColumn<unknown>['visibleFrom']>;

const WIDTHS: Readonly<Record<Breakpoint, number>> = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 };

/** A group's `visibleFrom` applies to its columns; a child's larger breakpoint wins. */
export function inheritVisibleFrom<Row>(column: DataGridColumn<Row>, from: Breakpoint): DataGridColumn<Row> {
  return column.visibleFrom && WIDTHS[column.visibleFrom] >= WIDTHS[from] ? column : { ...column, visibleFrom: from };
}

/** One media query listener per breakpoint asked for; none until then. */
export class BreakpointWatcher {
  private readonly queries = new Map<Breakpoint, MediaQueryList>();

  constructor(private readonly onChange: () => void) {}

  /** True when the viewport is narrower than `breakpoint`. */
  isBelow(breakpoint: Breakpoint): boolean {
    let query = this.queries.get(breakpoint);
    if (!query) {
      if (typeof globalThis.matchMedia !== 'function') return false;
      query = globalThis.matchMedia(`(min-width: ${WIDTHS[breakpoint]}px)`);
      query.addEventListener('change', this.onChange);
      this.queries.set(breakpoint, query);
    }
    return !query.matches;
  }

  dispose(): void {
    for (const query of this.queries.values()) query.removeEventListener('change', this.onChange);
    this.queries.clear();
  }
}
