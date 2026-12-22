// Paging module. The page stage is a zero-copy window over the order
// array (`subarray`); totals come from the stage input. With a remote source
// that performed paging, the stage is skipped and totals come from
// `DataSourceResult.totalRowCount`. Before a remote source's first result
// (and before a lazy group root loads) the total is unknown: any page is
// accepted as requested, and `paging.last` is rejected.

import { defineDataGridModule } from './engine.js';
import { createRowModel, dataRowCount } from './pipeline.js';
import type { DataGridModule, DataGridOptions, ModuleContext, RowModelSnapshot } from './types.js';

export interface PagingOptions {
  /** Enables paging. Default true when the module is registered. */
  readonly enabled?: boolean;
  /** Default 12. */
  readonly pageSize?: number;
  /** Initial 1-based page (`defaultQuery.paging.page` wins when present). */
  readonly page?: number;
  /**
   * Total row count of a source that pages remotely (`performed` includes
   * `page`). Wins over the total the source reports; use it when the source
   * cannot report one. Ignored when the page stage runs locally.
   */
  readonly totalRowCount?: number | null;
}

export interface PagingState {
  readonly enabled: boolean;
  /** Requested 1-based page; the effective page is clamped to the page count. */
  readonly page: number;
  readonly pageSize: number;
  /** `PagingOptions.totalRowCount`; null uses the source total. */
  readonly totalRowCount: number | null;
}

export interface PageInfo {
  readonly enabled: boolean;
  /**
   * Effective 1-based page: clamped to the page count when the page stage
   * runs locally; the requested page when the source pages remotely or the
   * total is unknown.
   */
  readonly page: number;
  readonly pageSize: number;
  /** Page count; the requested page while the total is unknown. */
  readonly pageCount: number;
  /** Rows across all pages; 0 while the total is unknown. */
  readonly totalRowCount: number;
  /** First and one-past-last row index of the page within `totalRowCount`. */
  readonly start: number;
  readonly end: number;
  /**
   * `false` while the total is unknown: before a remote source's first result
   * (without `PagingOptions.totalRowCount`) or before a lazy group root
   * loads. Absent once the total is known.
   */
  readonly totalKnown?: false;
}

export type PagingGoToPageCommand = { type: 'paging.goToPage'; page: number };
/** Keeps the first row of the current page visible, then clamps. */
export type PagingSetPageSizeCommand = { type: 'paging.setPageSize'; pageSize: number };
export type PagingSetEnabledCommand = { type: 'paging.setEnabled'; enabled: boolean };
/** Sets or clears (`null`) the remote total override (`PagingOptions.totalRowCount`). */
export type PagingSetTotalRowCountCommand = { type: 'paging.setTotalRowCount'; totalRowCount: number | null };
export type PagingNextCommand = { type: 'paging.next' };
export type PagingPreviousCommand = { type: 'paging.previous' };
export type PagingFirstCommand = { type: 'paging.first' };
export type PagingLastCommand = { type: 'paging.last' };
export type PagingCommand =
  | PagingGoToPageCommand
  | PagingSetPageSizeCommand
  | PagingSetEnabledCommand
  | PagingSetTotalRowCountCommand
  | PagingNextCommand
  | PagingPreviousCommand
  | PagingFirstCommand
  | PagingLastCommand;

export type PagingMethods<Row> = {
  /** Pager model: effective page, page count, totals. Identity is stable while nothing changes. */
  getInfo(ctx: ModuleContext<Row>): PageInfo;
};

export type PagingModule<Row> = DataGridModule<Row, PagingState, PagingCommand, 'paging', PagingMethods<Row>>;

const DEFAULT_PAGE_SIZE = 12;

function validInt(n: unknown, min: number): n is number {
  return typeof n === 'number' && Number.isInteger(n) && n >= min;
}

interface Totals {
  readonly total: number;
  /** False before a remote source's first result and before a lazy group root loads. */
  readonly known: boolean;
  /** The source pages (the page stage is skipped): the requested page is not clamped. */
  readonly remotePaged: boolean;
}

const UNKNOWN: Totals = Object.freeze({ total: 0, known: false, remotePaged: true });

function totalRows<Row>(ctx: ModuleContext<Row>): Totals {
  const snapshot = ctx.getSnapshot();
  const data = snapshot.data;
  const override = (ctx.getModuleState<PagingState>('paging') as PagingState | undefined)?.totalRowCount ?? null;
  // Before the first remote result every stage counts as performed by the source (engine.ts).
  if (data.mode === 'remote' && data.version === 0) return override !== null ? { total: override, known: true, remotePaged: true } : UNKNOWN;
  if (data.performed.includes('page')) {
    if (override !== null) return { total: override, known: true, remotePaged: true };
    // Lazy load grouping: the root level request pages top-level groups (null before the root loads).
    if (snapshot.rows.view?.kind === 'lazyGrouped') {
      const lazyTotal = (ctx.getModuleState<{ readonly lazyTotal?: number | null }>('grouping'))?.lazyTotal;
      if (lazyTotal === null) return UNKNOWN;
      if (lazyTotal !== undefined) return { total: lazyTotal, known: true, remotePaged: true };
    }
    return { total: data.totalRowCount, known: true, remotePaged: true };
  }
  const input = ctx.getStageInput('page');
  return { total: input ? dataRowCount(input) : dataRowCount(snapshot.rows), known: true, remotePaged: false };
}

function pageCountOf(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / pageSize));
}

function withPage(state: PagingState, page: number, pageSize = state.pageSize): PagingState {
  return page === state.page && pageSize === state.pageSize ? state : Object.freeze({ ...state, page, pageSize });
}

/**
 * Creates the `paging` module. Options are read from `options.paging`
 * (`PagingOptions`); `options.defaultQuery.paging` sets the initial page.
 */
export function createPagingModule<Row>(): PagingModule<Row> {
  const infos = new WeakMap<object, { state: PagingState; totals: Totals; info: PageInfo }>();
  const methods: PagingMethods<Row> = {
    getInfo(ctx) {
      const state = ctx.getModuleState<PagingState>('paging') as PagingState;
      const totals = totalRows(ctx);
      const snapshot = ctx.getSnapshot();
      const hit = infos.get(snapshot);
      if (hit && hit.state === state && hit.totals.total === totals.total && hit.totals.known === totals.known && hit.totals.remotePaged === totals.remotePaged) {
        return hit.info;
      }
      const { total, known } = totals;
      let info: PageInfo;
      if (!known) {
        // Unknown total: the requested page, as many pages as it needs, no rows counted.
        const page = state.enabled ? Math.max(1, state.page) : 1;
        const start = (page - 1) * state.pageSize;
        info = Object.freeze({ enabled: state.enabled, page, pageSize: state.pageSize, pageCount: page, totalRowCount: 0, start, end: start, totalKnown: false as const });
      } else {
        const pageCount = pageCountOf(total, state.pageSize);
        // A source that pages reports the requested page: a page past the end moves through a command (onPageChange).
        const page = !state.enabled ? 1 : totals.remotePaged ? Math.max(1, state.page) : Math.min(Math.max(1, state.page), pageCount);
        const start = state.enabled ? Math.min(total, (page - 1) * state.pageSize) : 0;
        const end = state.enabled ? Math.min(total, start + state.pageSize) : total;
        info = Object.freeze({ enabled: state.enabled, page, pageSize: state.pageSize, pageCount, totalRowCount: total, start, end });
      }
      infos.set(snapshot, { state, totals, info });
      return info;
    },
  };
  return defineDataGridModule<Row, PagingState, PagingCommand, 'paging', PagingMethods<Row>>({
    name: 'paging',
    commands: ['paging.goToPage', 'paging.setPageSize', 'paging.setEnabled', 'paging.setTotalRowCount', 'paging.next', 'paging.previous', 'paging.first', 'paging.last'],
    initialState(options: DataGridOptions<Row>): PagingState {
      const o = (options['paging'] ?? {}) as PagingOptions;
      const d = options.defaultQuery?.paging ?? null;
      const pageSize = d?.pageSize ?? o.pageSize ?? DEFAULT_PAGE_SIZE;
      const page = d?.page ?? o.page ?? 1;
      return Object.freeze({
        enabled: o.enabled ?? true,
        page: validInt(page, 1) ? page : 1,
        pageSize: validInt(pageSize, 1) ? pageSize : DEFAULT_PAGE_SIZE,
        totalRowCount: validInt(o.totalRowCount, 0) ? o.totalRowCount : null,
      });
    },
    reduce(state, command, ctx) {
      switch (command.type) {
        case 'paging.setEnabled':
          if (typeof command.enabled !== 'boolean') return ctx.reject('invalidEnabled');
          return command.enabled === state.enabled ? state : Object.freeze({ ...state, enabled: command.enabled, page: 1 });
        case 'paging.setPageSize': {
          if (!validInt(command.pageSize, 1)) return ctx.reject('invalidPageSize');
          const { total, known, remotePaged } = totalRows(ctx);
          // The page shown is clamped when the page stage runs locally (rows were removed since the page was requested).
          const shown = known && !remotePaged ? Math.min(state.page, pageCountOf(total, state.pageSize)) : state.page;
          const firstRow = (shown - 1) * state.pageSize;
          const page = Math.floor(firstRow / command.pageSize) + 1;
          return withPage(state, known ? Math.min(page, pageCountOf(total, command.pageSize)) : page, command.pageSize);
        }
        case 'paging.first':
          return withPage(state, 1);
        case 'paging.setTotalRowCount': {
          const total = command.totalRowCount;
          if (total !== null && !validInt(total, 0)) return ctx.reject('invalidTotalRowCount');
          return total === state.totalRowCount ? state : Object.freeze({ ...state, totalRowCount: total });
        }
        default:
          break;
      }
      if (!state.enabled) return ctx.reject('pagingDisabled');
      if (command.type === 'paging.goToPage') {
        if (!validInt(command.page, 1)) return ctx.reject('invalidPage');
        if (command.page === 1) return withPage(state, 1);
        // Out-of-range pages are rejected once the total is known; before that any page is requested as is.
        const { total, known } = totalRows(ctx);
        if (known && command.page > pageCountOf(total, state.pageSize)) return ctx.reject('pageOutOfRange');
        return withPage(state, command.page);
      }
      const { total, known } = totalRows(ctx);
      if (!known) {
        switch (command.type) {
          case 'paging.next':
            return withPage(state, state.page + 1);
          case 'paging.previous':
            return state.page <= 1 ? ctx.reject('pageOutOfRange') : withPage(state, state.page - 1);
          case 'paging.last':
            return ctx.reject('pageCountUnknown');
          default:
            return state;
        }
      }
      const pageCount = pageCountOf(total, state.pageSize);
      const current = Math.min(state.page, pageCount);
      switch (command.type) {
        case 'paging.next':
          return current >= pageCount ? ctx.reject('pageOutOfRange') : withPage(state, current + 1);
        case 'paging.previous':
          return current <= 1 ? ctx.reject('pageOutOfRange') : withPage(state, current - 1);
        case 'paging.last':
          return withPage(state, pageCount);
        default:
          return state;
      }
    },
    extendQuery(query, state) {
      const paging = query.paging;
      if (!state.enabled) return paging === null ? query : Object.freeze({ ...query, paging: null });
      if (paging && paging.page === state.page && paging.pageSize === state.pageSize) return query;
      return Object.freeze({ ...query, paging: Object.freeze({ page: state.page, pageSize: state.pageSize }) });
    },
    methods,
    pipeline: [
      {
        name: 'page',
        key: (_query, state) => [state.enabled, state.page, state.pageSize],
        run(input: RowModelSnapshot<Row>, ctx) {
          const state = ctx.state;
          if (!state.enabled) return input;
          const view = input.view;
          if (view) {
            // Group-aware paging: pages count data rows; captions and footers of the page's groups come along.
            if (!view.page) return input;
            const total = view.dataCount;
            const page = Math.min(Math.max(1, state.page), pageCountOf(total, state.pageSize));
            const start = Math.min(total, (page - 1) * state.pageSize);
            const end = Math.min(total, start + state.pageSize);
            if (start === 0 && end === total) return input;
            const paged = view.page(start, end);
            return Object.freeze({ ...input, count: paged.count, view: paged });
          }
          const total = input.count;
          const page = Math.min(Math.max(1, state.page), pageCountOf(total, state.pageSize));
          const start = Math.min(total, (page - 1) * state.pageSize);
          const end = Math.min(total, start + state.pageSize);
          if (start === 0 && end === total) return input;
          let order: Int32Array;
          if (input.order) {
            order = input.order.subarray(start, end);
          } else {
            order = new Int32Array(end - start);
            for (let i = start; i < end; i++) order[i - start] = i;
          }
          return createRowModel(input, order);
        },
      },
    ],
  });
}
