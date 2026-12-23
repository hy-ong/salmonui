'use client';

// DataGrid overlays: column menu, context menu, toolbar overflow menu,
// filter menu (Excel / checklist with a virtualized facet list,
// operator menu), and the column chooser. One overlay is open at a time; the
// open state lives in the `DataGridChrome` store, never in React state of the
// grid. Draft values inside an open dialog (checked facet keys, search text,
// chooser checkboxes) are local to the dialog and discarded on close.
//
// A lazy chunk: `DataGridOverlays`
// (overlay-slot.tsx) loads it when an overlay opens, and preloads it after
// mount for grids whose props can open one.

import {
  getColumnFilters,
  isColumnVisible,
  type ColumnFacet,
  type ColumnId,
  type ColumnsState,
  type CompiledColumn,
  type FacetOptions,
  type FacetValue,
  type FilterDescriptor,
  type Json,
  type RowId,
} from '@salmonui/data-grid/engine';
import { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import type { DataGridColumnChooser, DataGridMenuItem } from './chrome-types.js';
import type { DataGridColumnChooserContext } from './feature-types.js';
import { barOperatorFor, conditionsCommand, editableConditions, editorClassName, filterEditorProps, filterSource, formatFilterValue, inputTypeOf, LIST_OPERATORS, NO_VALUE_OPERATORS, operatorLabel, operatorsFor, parseFilterValue, valueTypeOf, type FilterCondition } from './filter-ui.js';
import { FilterValuesLoading } from './filter-loading.js';
import { filteringOf, sortingOf, sortOrderOf } from './query-config.js';
import type { DataGridErrorEvent } from './query-types.js';
import type { DateEditorProps } from './editing/date-picker.js';
import type { DataGridEditorContext, DataGridEditorProps } from './editing/edit-types.js';
import { customIcon, useDataGridIcons } from './icons.js';
import type { DataGridText } from './locale-text.js';
import type { DataGridColumn, DataGridSelectionMenuItem, DataGridSelectionMenuItemId } from './types.js';
import type { OverlayState } from './chrome.js';
import { blockInset } from '@salmonui/core/internal/collection/virtual';
import { gridEvent, type DataGridEventSource } from '@salmonui/core/internal/events';
import { columnInfo } from './column-info.js';
import { useEngineSelector, useDataGridInstance, useDataGridText } from './context.js';
import type { DataGridInstance } from './instance.js';
import { menuAction } from './menu-action.js';
import { DataGridMenu, DataGridPopover, rectOf, SUBMENU_HOVER_MS, type AnchorRect } from './popover.js';
import { hasRemoteSelection, isRemoteFacet, readRemoteFacet, useRemoteFacet } from './remote-facet.js';

function joinClass(...parts: (string | undefined | false | null)[]): string {
  let out = '';
  for (const p of parts) if (p) out = out ? `${out} ${p}` : p;
  return out;
}

/** Event source of a menu dismissal. */
function closeSource(reason: 'outside' | 'escape' | 'tab' | 'action' | 'collapse'): 'pointer' | 'keyboard' {
  return reason === 'outside' || reason === 'action' ? 'pointer' : 'keyboard';
}

/** The open overlay (rendered by `DataGridOverlays` in overlay-slot.tsx once this chunk is loaded). */
export function OverlayContent({ instance, overlay, loadBuilder, loadDatePicker, loadItems }: { instance: DataGridInstance<unknown>; overlay: OverlayState; loadBuilder: BuilderLoader; loadDatePicker: DatePickerLoader; loadItems: ItemsLoader }) {
  const chrome = instance.chrome;
  const props = instance.props;
  const text = useDataGridText();
  const rtl = instance.rtl;
  const close = (): void => chrome.close();
  switch (overlay.kind) {
    case 'columnMenu': {
      const column = chrome.column(overlay.columnId);
      if (!column) return null;
      const menu = (
        <DataGridMenu
          items={overlay.items}
          anchor={overlay.anchor}
          container={overlay.container}
          rtl={rtl}
          label={text('columnMenuLabel', { column: column.headerText })}
          className={joinClass('salmon-data-grid-column-menu', props.classNames?.columnMenu)}
          style={props.styles?.columnMenu}
          onAction={(item, source) => menuAction(chrome, item, overlay.columnId, null, source)}
          onClose={(reason) => chrome.close(reason !== 'outside', closeSource(reason))}
        />
      );
      return props.renderColumnMenu ? <>{props.renderColumnMenu({ field: overlay.columnId, column: columnInfo(column), items: overlay.items, defaultMenu: menu, close })}</> : menu;
    }
    case 'selectionMenu': {
      const items = selectionMenuItems(instance, text);
      return (
        <DataGridMenu
          items={items}
          anchor={overlay.anchor}
          container={overlay.container}
          rtl={rtl}
          label={text('selectionColumnHeader')}
          className="salmon-data-grid-selection-menu"
          onAction={(item, source) => selectionMenuAction(instance, item.id, source)}
          onClose={(reason) => chrome.close(reason !== 'outside', closeSource(reason))}
        />
      );
    }
    case 'contextMenu': {
      const menu = (
        <DataGridMenu
          items={overlay.items}
          anchor={overlay.anchor}
          container={overlay.container}
          rtl={rtl}
          label={text('contextMenuLabel')}
          className={joinClass('salmon-data-grid-context-menu', props.classNames?.contextMenu)}
          style={props.styles?.contextMenu}
          onAction={(item, source) => menuAction(chrome, item, 'field' in overlay.target ? overlay.target.field : null, overlay.target, source)}
          onClose={(reason) => chrome.close(reason !== 'outside', closeSource(reason))}
        />
      );
      return props.renderContextMenu ? <>{props.renderContextMenu({ target: overlay.target, items: overlay.items, defaultMenu: menu, close })}</> : menu;
    }
    case 'toolbarOverflow':
      return (
        <DataGridMenu
          items={overlay.items}
          anchor={overlay.anchor}
          container={overlay.container}
          rtl={rtl}
          label={text('more')}
          className="salmon-data-grid-toolbar-overflow"
          onAction={(item, source) => {
            const tb = chrome.toolbarItems().find((i) => i.id === item.id);
            chrome.close();
            if (tb) chrome.runToolbarItem(tb, null, source);
          }}
          onClose={(reason) => chrome.close(reason !== 'outside')}
        />
      );
    case 'filterMenu': {
      const column = chrome.column(overlay.columnId);
      if (!column) return null;
      const def = column.def as DataGridColumn<unknown>;
      if (def.renderFilterMenu || (chrome.filterUi(column) === 'checklist' && (def.filter?.items || def.filter?.multiple === false)))
        return <FilterItemsOverlay key={overlay.columnId} instance={instance} columnId={overlay.columnId} anchor={overlay.anchor} container={overlay.container} source={overlay.source} load={loadItems} />;
      // Keyed: opened for another column while open, it starts from that column's filter.
      return <FilterMenu key={overlay.columnId} instance={instance} columnId={overlay.columnId} anchor={overlay.anchor} container={overlay.container} source={overlay.source} loadDatePicker={loadDatePicker} />;
    }
    case 'columnChooser':
      return <ColumnChooser instance={instance} anchor={overlay.anchor} container={overlay.container} />;
    case 'filterBuilder':
      return <FilterBuilderOverlay instance={instance} anchor={overlay.anchor} container={overlay.container} load={loadBuilder} />;
  }
}

// ---------------------------------------------------------------------------
// Selection column menu (`selection.menu`)
// ---------------------------------------------------------------------------

const SELECTION_MENU_DEFAULT = ['all', 'invert', 'clear'] as const;

function selectionMenuSpec(instance: DataGridInstance<unknown>): readonly (DataGridSelectionMenuItemId | DataGridSelectionMenuItem)[] {
  const selection = instance.props.selection;
  const menu = typeof selection === 'object' ? selection.menu : undefined;
  return Array.isArray(menu) ? menu : menu ? SELECTION_MENU_DEFAULT : [];
}

function selectionMenuItems(instance: DataGridInstance<unknown>, text: DataGridText): DataGridMenuItem[] {
  return selectionMenuSpec(instance).map((item) => {
    if (typeof item !== 'string') return { id: item.id, label: item.label, ...(item.icon === undefined ? {} : { icon: item.icon }), ...(item.disabled ? { disabled: true } : {}) };
    return { id: item, label: text(item === 'all' ? 'selectAllRows' : item === 'invert' ? 'invertSelection' : 'clear') };
  });
}

function selectionMenuAction(instance: DataGridInstance<unknown>, id: string, source: DataGridEventSource): void {
  const custom = selectionMenuSpec(instance).find((item) => typeof item !== 'string' && item.id === id) as DataGridSelectionMenuItem | undefined;
  instance.chrome.close(true, source);
  if (custom) {
    const rows = instance.engine.getSnapshot().rows;
    const ids: RowId[] = [];
    for (let i = 0; i < rows.count; i++) {
      const rowId = instance.engine.getRowIdAt(i);
      if (rowId !== undefined && instance.engine.getRowSnapshot(rowId)?.kind === 'data' && instance.interaction.canSelectRow(rowId)) ids.push(rowId);
    }
    custom.onSelect?.(ids);
    return;
  }
  if (id === 'clear') {
    // Rows the user cannot deselect keep their state.
    const locked = instance.api.getSelectedRowIds().filter((rowId) => !instance.interaction.canSelectRow(rowId));
    instance.dispatchFrom(source, locked.length ? { type: 'selection.selectRows', rowIds: locked } : { type: 'selection.clear', rows: true });
  } else instance.dispatchFrom(source, { type: id === 'all' ? 'selection.selectAllFiltered' : 'selection.invert' });
}

// ---------------------------------------------------------------------------
// Filter builder: a lazy chunk of its own, loaded from this chunk
// ---------------------------------------------------------------------------

// The filter builder chunk imports shared code through this chunk only: every
// module it reaches is then reached by this chunk too, so the new dynamic
// entry changes no chunk grouping of the static bundle.
export { barOperatorFor, filterSource, formatFilterValue, inputTypeOf, NO_VALUE_OPERATORS, operatorLabel, operatorsFor, parseFilterValue, valueTypeOf } from './filter-ui.js';
export { filterEntries, filteringOf, gridFilters } from './query-config.js';
export { DataGridPopover } from './popover.js';
export { columnInfo } from './column-info.js';
export { isRemoteFacet, useRemoteFacet } from './remote-facet.js';
export { FilterValuesLoading } from './filter-loading.js';

type BuilderChunk = typeof import('./filter-builder.js');
/**
 * `() => import('./filter-builder.js')`, passed in by overlay-slot.tsx: the
 * dynamic import stays in the static bundle, so this chunk needs no preload
 * helper of its own.
 */
export type BuilderLoader = () => Promise<BuilderChunk>;

// One load per page (a load cache, not render state).
let builderLoad: Promise<BuilderChunk> | null = null;
let loadedBuilder: BuilderChunk | null = null;
const builderListeners = new Set<() => void>();

/** Loads the filter builder chunk (preloaded after mount for grids with `filtering.builder`). */
export function preloadFilterBuilder(load: BuilderLoader): Promise<BuilderChunk> {
  return (builderLoad ??= load().then(
    (chunk) => {
      loadedBuilder = chunk;
      for (const l of builderListeners) l();
      return chunk;
    },
    (error: unknown) => {
      builderLoad = null; // the next open retries
      throw error;
    },
  ));
}

const subscribeBuilder = (listener: () => void): (() => void) => {
  builderListeners.add(listener);
  return () => {
    builderListeners.delete(listener);
  };
};
const getBuilder = (): BuilderChunk | null => loadedBuilder;
const getServerBuilder = (): BuilderChunk | null => null;

function FilterBuilderOverlay({ instance, anchor, container, load }: { instance: DataGridInstance<unknown>; anchor: AnchorRect; container: Element; load: BuilderLoader }) {
  const chunk = useSyncExternalStore(subscribeBuilder, getBuilder, getServerBuilder);
  useEffect(() => {
    if (!chunk) void preloadFilterBuilder(load).catch(() => undefined);
  }, [chunk, load]);
  return chunk ? <chunk.FilterBuilderDialog instance={instance} anchor={anchor} container={container} /> : null;
}

// ---------------------------------------------------------------------------
// Choice list (`filter.items`, `multiple: false`) and `renderFilterMenu`: a lazy chunk of its own
// ---------------------------------------------------------------------------

type ItemsChunk = typeof import('./filter-items.js');
export type ItemsLoader = () => Promise<ItemsChunk>;

// One load per page (a load cache, not render state).
let loadedItems: ItemsChunk | null = null;

function FilterItemsOverlay({ load, ...props }: { instance: DataGridInstance<unknown>; columnId: ColumnId; anchor: AnchorRect; container: Element; source: DataGridEventSource; load: ItemsLoader }) {
  const [chunk, setChunk] = useState(loadedItems);
  useEffect(() => {
    if (chunk) return;
    let live = true;
    load().then(
      (c) => {
        loadedItems = c;
        if (live) setChunk(c);
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, [chunk, load]);
  return chunk ? <chunk.FilterItemsMenu {...props} /> : null;
}

// ---------------------------------------------------------------------------
// Date value editor: the editing chunk's date picker, loaded on demand
// ---------------------------------------------------------------------------

type DatePickerChunk = typeof import('./date-picker-chunk.js');
/**
 * `() => import('./date-picker-chunk.js')`, passed in by overlay-slot.tsx
 * like `BuilderLoader`: the filter dialogs edit date and date-time values with
 * the grid's own date editor (text in the locale's date order plus a calendar).
 */
export type DatePickerLoader = () => Promise<DatePickerChunk>;

// One load per page (a load cache, not render state).
let pickerLoad: Promise<DatePickerChunk> | null = null;
let loadedPicker: DatePickerChunk | null = null;
const pickerListeners = new Set<() => void>();

function preloadDatePicker(load: DatePickerLoader): Promise<DatePickerChunk> {
  return (pickerLoad ??= load().then(
    (chunk) => {
      loadedPicker = chunk;
      for (const l of pickerListeners) l();
      return chunk;
    },
    (error: unknown) => {
      pickerLoad = null; // the next open retries
      throw error;
    },
  ));
}

const subscribePicker = (listener: () => void): (() => void) => {
  pickerListeners.add(listener);
  return () => {
    pickerListeners.delete(listener);
  };
};
const getPicker = (): DatePickerChunk | null => loadedPicker;
const getServerPicker = (): DatePickerChunk | null => null;

type DateEditorInput = DateEditorProps['input'];

const pad2 = (n: number): string => String(n).padStart(2, '0');

/** Editor text of a date the date editor chose: `YYYY-MM-DD` (its UTC day) for dates, the local `YYYY-MM-DDTHH:mm` for date-times. */
function dateDraftText(value: unknown, withTime: boolean): string {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) return '';
  if (!withTime) return value.toISOString().slice(0, 10);
  return `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}T${pad2(value.getHours())}:${pad2(value.getMinutes())}`;
}

// ---------------------------------------------------------------------------
// Filter menu
// ---------------------------------------------------------------------------

type FacetApi = { getFacet(columnId: ColumnId, options?: FacetOptions): ColumnFacet | undefined };

const ALL_VALUES = 0x7fffffff;
const ITEM_HEIGHT = 32;
const LIST_HEIGHT = 256;
const OVERSCAN = 6;
/** `filtering.checklistPageSize` default. */
export const DEFAULT_CHECKLIST_PAGE_SIZE = 100;
/** A formatted code column with more distinct values than this keeps the text editor (no dropdown). */
const CODE_OPTION_LIMIT = 200;

/**
 * Checklist draft over a paged facet: `base` is the checked
 * state of every value without a flip (all, none, or each value's current
 * `selected`), `flips` the values toggled away from it. Only toggled values
 * are held, so a draft never needs the values that are not loaded yet.
 */
interface Draft {
  readonly base: 'all' | 'none' | 'current';
  readonly flips: ReadonlyMap<string, FacetValue>;
}

const ALL_CHECKED: Draft = { base: 'all', flips: new Map() };

function baseChecked(draft: Draft, v: FacetValue): boolean {
  return draft.base === 'all' ? true : draft.base === 'none' ? false : v.selected;
}

function isChecked(draft: Draft, v: FacetValue): boolean {
  return draft.flips.has(v.key) !== baseChecked(draft, v);
}

function flipped(draft: Draft, v: FacetValue): Draft {
  const flips = new Map(draft.flips);
  if (!flips.delete(v.key)) flips.set(v.key, v);
  return { base: draft.base, flips };
}

/** Checked values of the whole facet (loaded or not). */
function checkedCountOf(draft: Draft, facet: ColumnFacet | undefined): number {
  const total = facet?.distinctCount ?? 0;
  let n = draft.base === 'all' ? total : draft.base === 'none' ? 0 : (facet?.selectedCount ?? 0);
  for (const v of draft.flips.values()) n += baseChecked(draft, v) ? -1 : 1;
  return n;
}

/** One condition of the menu / Excel custom filter: operator plus editor text (two for `between`). */
interface ConditionDraft {
  readonly operator: string;
  readonly text: string;
  readonly text2: string;
}

function draftOf(column: CompiledColumn<unknown>, condition: FilterCondition | undefined, fallback: string): ConditionDraft {
  if (!condition) return { operator: fallback, text: '', text2: '' };
  const v = condition.value;
  if (condition.operator === 'between' && Array.isArray(v)) return { operator: 'between', text: formatFilterValue(column, v[0] as Json), text2: formatFilterValue(column, v[1] as Json) };
  return { operator: condition.operator, text: formatFilterValue(column, v), text2: '' };
}

/** Parsed condition, or null when the draft is incomplete or invalid. */
function conditionOf(column: CompiledColumn<unknown>, d: ConditionDraft, templateValue: Json | undefined): FilterCondition | null {
  if (NO_VALUE_OPERATORS.has(d.operator)) return { operator: d.operator, value: null };
  if (templateValue !== undefined) return templateValue === null || templateValue === '' ? null : { operator: d.operator, value: templateValue };
  if (d.operator === 'between') {
    const a = parseFilterValue(column, d.text);
    const b = parseFilterValue(column, d.text2);
    return a === undefined || b === undefined ? null : { operator: 'between', value: [a, b] };
  }
  if (valueTypeOf(column) === 'boolean' && d.text === '') return { operator: d.operator, value: true };
  const value = parseFilterValue(column, d.text);
  return value === undefined ? null : { operator: d.operator, value };
}

/** One choice of a code column's value dropdown: the filter value as editor text, and the text the cell shows. */
interface CodeOption {
  readonly text: string;
  readonly label: string;
}

function pathOf(row: unknown, path: string): unknown {
  let v = row;
  for (const part of path.split('.')) {
    if (v === null || v === undefined) return undefined;
    v = (v as Record<string, unknown>)[part];
  }
  return v;
}

/**
 * The values a code column declares, so its dropdown does not depend on the rows the other filters leave or on
 * a facet answer: `filter.options`; a lookup column's local lookup rows (it filters by their display text); a
 * `select` editor's `editorProps.options`. Null when the column declares none (the dropdown then lists the facet).
 */
function declaredCodeOptions(column: CompiledColumn<unknown>): readonly CodeOption[] | null {
  const def = column.def as DataGridColumn<unknown>;
  const own = def.filter?.options;
  if (own) return own.map((o) => ({ text: formatFilterValue(column, o.value), label: o.label }));
  const lookup = column.lookup;
  if (lookup) {
    if (!Array.isArray(lookup.data)) return null;
    const out: CodeOption[] = [];
    const seen = new Set<string>();
    for (const row of lookup.data as readonly unknown[]) {
      const label = pathOf(row, lookup.displayField);
      if (label === null || label === undefined || label === '') continue;
      const text = String(label);
      if (seen.has(text)) continue;
      seen.add(text);
      out.push({ text, label: text });
    }
    return out;
  }
  if (def.editor === 'select' && def.editorProps?.options) {
    return def.editorProps.options.map((o) => {
      const value = (typeof o === 'object' && o !== null ? o.value : o) as Json;
      return { text: formatFilterValue(column, value), label: typeof o === 'object' && o !== null ? o.label : String(o) };
    });
  }
  return null;
}

/** Operators a code dropdown edits: the ones that compare one whole value. */
const CODE_OPERATORS: ReadonlySet<string> = new Set(['equal', 'notEqual']);

/** Group of an operator in the Excel filter's operator submenu (a separator between groups). */
function operatorGroup(op: string): number {
  if (op === 'equal' || op === 'notEqual') return 0;
  if (op === 'greaterThan' || op === 'greaterThanOrEqual' || op === 'lessThan' || op === 'lessThanOrEqual' || op === 'between') return 1;
  if (NO_VALUE_OPERATORS.has(op)) return 3;
  return 2;
}

/** Catalog keys of the Excel filter's sort items and condition submenu, by the column's value type. */
function excelKeys(column: CompiledColumn<unknown>): { asc: 'sortAtoZ' | 'sortSmallestToLargest' | 'sortOldestToNewest' | 'sortAscending'; desc: 'sortZtoA' | 'sortLargestToSmallest' | 'sortNewestToOldest' | 'sortDescending'; conditions: 'textFilter' | 'numberFilter' | 'dateFilter' | 'dateTimeFilter' | null } {
  switch (valueTypeOf(column)) {
    case 'string':
      return { asc: 'sortAtoZ', desc: 'sortZtoA', conditions: 'textFilter' };
    case 'number':
      return { asc: 'sortSmallestToLargest', desc: 'sortLargestToSmallest', conditions: 'numberFilter' };
    case 'date':
      return { asc: 'sortOldestToNewest', desc: 'sortNewestToOldest', conditions: column.type === 'datetime' ? 'dateTimeFilter' : 'dateFilter' };
    default:
      // Boolean columns: the checklist is the whole filter (no condition submenu), as in Excel.
      return { asc: 'sortAscending', desc: 'sortDescending', conditions: null };
  }
}

const DEFAULT_SORT_ORDER: readonly ('asc' | 'desc' | null)[] = ['asc', 'desc', null];

function FilterMenu({
  instance,
  columnId,
  anchor,
  container,
  source: openSource,
  loadDatePicker,
}: {
  instance: DataGridInstance<unknown>;
  columnId: ColumnId;
  anchor: AnchorRect;
  container: Element;
  source: DataGridEventSource;
  loadDatePicker: DatePickerLoader;
}) {
  const chrome = instance.chrome;
  const engine = instance.engine;
  const text = useDataGridText();
  const settings = filteringOf(instance.props);
  const column = chrome.column(columnId) as CompiledColumn<unknown>;
  const rawUi = chrome.filterUi(column);
  // A filter row column opened through the column menu gets the operator menu.
  const ui = rawUi === 'row' ? 'menu' : rawUi;
  const excel = ui === 'excel';
  const checklist = excel || ui === 'checklist';
  const facetApi = (engine as unknown as { filter?: FacetApi }).filter;
  const id = useId();
  const valueType = valueTypeOf(column);
  // The condition editors and the Excel operator submenu offer the column's operators (`filter.operators`,
  // `filtering.operators`), list operators left to the checklist.
  const operators = useMemo(() => operatorsFor(column, settings).filter((op) => !LIST_OPERATORS.has(op)), [column, settings]);
  const fallback = barOperatorFor(column, settings);
  const initialOperator = operators.includes(fallback) ? fallback : ((operators[0] ?? fallback) as string);
  const existing = useMemo(() => editableConditions(engine.getSnapshot().query.filters, columnId), [engine, columnId]);
  const filtered = useMemo(() => getColumnFilters(engine.getSnapshot().query.filters, columnId).length > 0, [engine, columnId]);
  const [search, setSearch] = useState('');
  // Values load `checklistPageSize` at a time (more as the list scrolls to its end), never all at once by default.
  const pageSize = Math.max(1, Math.floor(settings?.checklistPageSize ?? DEFAULT_CHECKLIST_PAGE_SIZE));
  const firstLimit = settings?.checklistInfiniteScroll === false ? ALL_VALUES : pageSize;
  const [limit, setLimit] = useState(firstLimit);
  // a remote source answers the checklist values (`read({ facet })`); the core facet is local only.
  const remote = checklist && isRemoteFacet(engine as never);
  const remoteFacet = useRemoteFacet(engine as never, column, remote, search, limit);
  const localFacet = useMemo(
    () => (checklist && !remote ? facetApi?.getFacet(columnId, search ? { search, limit } : { limit }) : undefined),
    [checklist, remote, facetApi, columnId, search, limit],
  );
  const facet = remote ? remoteFacet.facet : localFacet;
  // A source without facets (or a core that cannot list them): no value list, only what still works.
  const unavailable = facet?.status === 'unavailable';
  // The unsearched draft starts from the column's current filter; a search starts with every match checked.
  const [draft, setDraft] = useState<Draft>(() => {
    if (remote) return { base: hasRemoteSelection(engine as never, column) ? 'current' : 'all', flips: new Map() };
    const initial = checklist ? facetApi?.getFacet(columnId, { limit: firstLimit }) : undefined;
    return { base: initial && initial.selectedCount < initial.distinctCount ? 'current' : 'all', flips: new Map() };
  });
  const [searchDraft, setSearchDraft] = useState<Draft>(ALL_CHECKED);
  const canLoadMore = facet?.truncated === true && !(remote && remoteFacet.loading);
  const loadMore = (): void => {
    if (canLoadMore && facet) setLimit(facet.values.length + pageSize);
  };
  const [first, setFirst] = useState<ConditionDraft>(() => draftOf(column, existing.conditions[0], initialOperator));
  const [second, setSecond] = useState<ConditionDraft>(() => draftOf(column, existing.conditions[1], initialOperator));
  const [predicate, setPredicate] = useState<'and' | 'or'>(existing.predicate);
  const defaultMatchCase = settings?.matchCase === true;
  const [matchCase, setMatchCase] = useState(existing.matchCase ?? defaultMatchCase);
  const [templateValue, setTemplateValue] = useState<Json | undefined>(undefined);
  const [templateValue2, setTemplateValue2] = useState<Json | undefined>(undefined);
  // The Excel filter is a panel (sort, clear, conditions submenu, checklist) that hands over to the custom filter dialog.
  const [view, setView] = useState<'panel' | 'custom'>('panel');
  const custom = view === 'custom';
  const customSource = useRef<DataGridEventSource>('pointer');
  const [submenu, setSubmenu] = useState<AnchorRect | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const firstRef = useRef<HTMLSelectElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<HTMLDivElement | null>(null);
  const conditionsItemRef = useRef<HTMLDivElement | null>(null);

  // Date and date-time values use the grid's date editor (its chunk loads with the dialog).
  const dateColumn = valueType === 'date';
  const pickerChunk = useSyncExternalStore(subscribePicker, getPicker, getServerPicker);
  useEffect(() => {
    if (dateColumn && !pickerChunk && ui !== 'checklist') void preloadDatePicker(loadDatePicker).catch(() => undefined);
  }, [dateColumn, pickerChunk, ui, loadDatePicker]);
  const def = column.def as DataGridColumn<unknown>;
  // A column that stores codes and shows them through `valueFormatter` (or a lookup's display text), or declares
  // `filter.options`, picks Equal / Not equal values from a dropdown, so nobody types a raw code. The values are the
  // ones the column declares (declaredCodeOptions), else its facet: the local core facet, or the remote one the
  // checklist already loaded.
  const codeOptions = useMemo((): readonly CodeOption[] | null => {
    if (ui === 'checklist' || valueType === 'boolean' || valueType === 'date') return null;
    const declared = declaredCodeOptions(column);
    if (declared) return declared;
    if (!def.valueFormatter && !column.lookup) return null;
    let values: readonly FacetValue[] | undefined;
    if (remote) values = !search && remoteFacet.facet && !remoteFacet.facet.truncated && remoteFacet.facet.status !== 'unavailable' ? remoteFacet.facet.values : undefined;
    else {
      const all = facetApi?.getFacet(columnId, { limit: CODE_OPTION_LIMIT });
      values = all && all.status !== 'unavailable' && !all.truncated ? all.values : undefined;
    }
    if (!values) return null;
    const out: CodeOption[] = [];
    // A lookup column filters by its display text; a formatted column by the stored value.
    for (const v of values) if (!v.blank) out.push({ text: column.lookup ? v.label : formatFilterValue(column, v.value), label: v.label });
    return out;
  }, [ui, valueType, def.valueFormatter, column, remote, search, remoteFacet.facet, facetApi, columnId]);

  useLayoutEffect(() => {
    if (custom) {
      const root = popoverRef.current;
      (root?.querySelector<HTMLElement>('[data-index="0"] [data-filter-value]') ?? firstRef.current)?.focus({ preventScroll: true });
      return;
    }
    if (checklist && !unavailable) searchRef.current?.focus({ preventScroll: true });
    else if (excel) itemsRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true });
    else if (checklist) popoverRef.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
    else firstRef.current?.focus({ preventScroll: true });
    // Focus moves once per view (and when the value list turns out to be unavailable), not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checklist, custom, unavailable]);
  // onFilterMenuOpen once per opening, after the menu rendered (the ref survives StrictMode's effect replay).
  const announced = useRef(false);
  useLayoutEffect(() => {
    if (announced.current) return;
    announced.current = true;
    chrome.filterMenuOpened(columnId, 'menu', openSource);
  }, [chrome, columnId, openSource]);
  // ...and once when the custom filter dialog rendered.
  const announcedCustom = useRef(false);
  useLayoutEffect(() => {
    if (!custom || announcedCustom.current) return;
    announcedCustom.current = true;
    chrome.filterMenuOpened(columnId, 'custom', customSource.current);
  }, [chrome, columnId, custom]);

  // A press elsewhere in the panel closes the conditions submenu (its own outside press check counts the panel as inside).
  const submenuOpen = submenu !== null;
  useEffect(() => {
    const root = popoverRef.current;
    if (!submenuOpen || !root) return;
    const onPointerDown = (event: PointerEvent): void => {
      if (!conditionsItemRef.current?.contains(event.target as Node)) setSubmenu(null);
    };
    root.addEventListener('pointerdown', onPointerDown);
    return () => root.removeEventListener('pointerdown', onPointerDown);
  }, [submenuOpen]);

  const values = facet?.values ?? [];
  const searched = search !== '';
  const active = searched ? searchDraft : draft;
  const setActive = searched ? setSearchDraft : setDraft;
  // Select-all reflects every (searched) value, loaded or not.
  const total = facet?.distinctCount ?? 0;
  const checkedCount = checkedCountOf(active, facet);
  const allState = checkedCount === 0 ? false : checkedCount === total ? true : 'mixed';

  const onSearch = (next: string): void => {
    setSearch(next);
    setLimit(firstLimit);
    setSearchDraft(ALL_CHECKED);
  };
  const toggleAll = (): void => setActive({ base: allState !== true ? 'all' : 'none', flips: new Map() });
  const toggle = (v: FacetValue): void => setActive(flipped(active, v));

  // Match case is for typed text: a condition whose value is picked from the code dropdown has none, so the box shows
  // while at least one condition types its value. A `renderFilter` editor may be free text: it keeps the box.
  const typesText = (d: ConditionDraft): boolean => def.renderFilter !== undefined || !(codeOptions && CODE_OPERATORS.has(d.operator));
  const matchCaseShown = valueType === 'string' && (typesText(first) || typesText(second));
  const c1 = conditionOf(column, first, def.renderFilter ? templateValue : undefined);
  const c2 = excel ? conditionOf(column, second, def.renderFilter ? templateValue2 : undefined) : null;
  const source = filterSource(ui);
  const useConditions = ui === 'menu' || custom;

  const apply = (override?: Json, override2?: Json): void => {
    const filters = engine.getSnapshot().query.filters;
    if (useConditions) {
      const head = override !== undefined ? conditionOf(column, first, override) : c1;
      if (!head) return;
      const tail = override2 !== undefined ? conditionOf(column, second, override2) : c2;
      // Match case is written when the box differs from the grid default, or the condition already had its own; not
      // when the box is hidden (code values).
      const caseFlag = custom && matchCaseShown && (matchCase !== defaultMatchCase || existing.matchCase !== undefined) ? matchCase : undefined;
      instance.dispatchFrom('pointer', conditionsCommand(filters, columnId, tail ? [head, tail] : [head], predicate, source, caseFlag));
    } else if (checklist) {
      if (!searched && draft.base === 'all' && draft.flips.size === 0) instance.dispatchFrom('pointer', { type: 'filter.remove', columnId });
      else {
        const unchecked = total - checkedCount;
        const flips = [...active.flips.values()].map((v) => v.value);
        let operator: 'in' | 'notIn';
        let value: Json[];
        if (!searched && active.base === 'all' && unchecked <= checkedCount) {
          // The unchecked values are exactly the flips: no full read.
          operator = 'notIn';
          value = flips;
        } else if (active.base === 'none' && (searched || checkedCount <= unchecked)) {
          operator = 'in';
          value = flips;
        } else {
          // Every (searched) value is read once, on apply only.
          const decide = (all: readonly FacetValue[]): void => {
            const pick: Json[] = [];
            const skip: Json[] = [];
            for (const v of all) (isChecked(active, v) ? pick : skip).push(v.value);
            if (pick.length === 0) return; // no match is checked: OK is disabled for it too
            const useNotIn = !searched && skip.length < pick.length;
            instance.dispatchFrom('pointer', { type: 'filter.byColumn', columnId, operator: useNotIn ? 'notIn' : 'in', value: useNotIn ? skip : pick, source: filterSource(ui) });
          };
          if (!remote) decide(facetApi?.getFacet(columnId, searched ? { search, limit: ALL_VALUES } : { limit: ALL_VALUES })?.values ?? []);
          else if (facet && !facet.truncated && remoteFacet.search === search) decide(facet.values);
          else {
            // Remote and not every value loaded (or those of the previous search): one more facet read for all of them, then apply.
            readRemoteFacet(engine as never, column, { search, limit: ALL_VALUES, signal: new AbortController().signal }).then(
              (all) => decide(all.values),
              // The menu is closed and the filter was not applied: report it like a rejected filter command.
              (error: unknown) => instance.props.onError?.(gridEvent<DataGridErrorEvent>('error', 'pointer', { error: error instanceof Error ? error : new Error(String(error)), action: 'filter' })),
            );
          }
          chrome.close();
          return;
        }
        instance.dispatchFrom('pointer', { type: 'filter.byColumn', columnId, operator, value, source: filterSource(ui) });
      }
    }
    chrome.close();
  };
  const clear = (eventSource: DataGridEventSource = 'pointer'): void => {
    instance.dispatchFrom(eventSource, { type: 'filter.remove', columnId });
    chrome.close(true, eventSource);
  };
  const canApply = useConditions ? c1 !== null : checkedCount > 0;
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    if (event.key === 'Enter' && (event.target as HTMLElement).tagName === 'INPUT' && (event.target as HTMLInputElement).type !== 'checkbox' && (event.target as HTMLInputElement).type !== 'radio' && canApply) {
      event.preventDefault();
      apply();
    }
  };

  /** Opens the custom filter dialog (a condition submenu item), after `onBeforeFilterMenuOpen` with `dialog: 'custom'`. */
  const openCustom = (operator: string | null, eventSource: DataGridEventSource): void => {
    if (!chrome.beforeFilterMenuOpen(columnId, 'custom', eventSource)) return;
    if (operator !== null) {
      // An operator item starts the first condition with that operator; the applied value stays when it is the same.
      setFirst((d) => (d.operator === operator ? d : { operator, text: '', text2: '' }));
      setTemplateValue(undefined);
    }
    customSource.current = eventSource;
    setSubmenu(null);
    setView('custom');
  };
  const keys = excelKeys(column);
  const sortOrder = sortOrderOf(sortingOf(instance.props), column) ?? DEFAULT_SORT_ORDER;
  const sortable = excel && chrome.sortable(column);
  const sortDirection = chrome.sortDirection(columnId);
  const panelItems: PanelItem[] = [];
  if (sortable && sortOrder.includes('asc')) panelItems.push({ id: 'sortAscending', label: text(keys.asc), checked: sortDirection === 'asc' });
  if (sortable && sortOrder.includes('desc')) panelItems.push({ id: 'sortDescending', label: text(keys.desc), checked: sortDirection === 'desc' });
  panelItems.push({ id: 'clearFilter', label: text('clearFilter'), disabled: !filtered, separator: panelItems.length > 0 });
  if (keys.conditions && operators.length > 0) panelItems.push({ id: 'conditions', label: text(keys.conditions), submenu: true, marked: existing.conditions.length > 0 });
  const runPanelItem = (itemId: PanelItem['id'], eventSource: DataGridEventSource, el: HTMLElement): void => {
    switch (itemId) {
      case 'sortAscending':
      case 'sortDescending':
        // Sorting closes the panel, like a column menu sort item; the pending checklist draft is dropped.
        chrome.close(true, eventSource);
        instance.dispatchFrom(eventSource, { type: 'sort.column', columnId, direction: itemId === 'sortAscending' ? 'asc' : 'desc', multi: false });
        return;
      case 'clearFilter':
        clear(eventSource);
        return;
      case 'conditions':
        setSubmenu(rectOf(el));
        return;
    }
  };
  // Operator submenu: the column's operators, then "Custom filter…"; the applied condition's item is checked.
  const single = existing.conditions.length === 1 ? (existing.conditions[0] as FilterCondition).operator : null;
  const anyCustom = existing.conditions.length > 0;
  const submenuItems: DataGridMenuItem[] = [];
  for (const op of operators) {
    const prev = submenuItems[submenuItems.length - 1];
    if (prev && !prev.separator && operatorGroup(prev.id.slice(3)) !== operatorGroup(op)) submenuItems.push({ id: `__sep${submenuItems.length}`, separator: true });
    submenuItems.push({ id: `op:${op}`, label: `${operatorLabel(text, op)}…`, ...(anyCustom ? { checked: single === op } : {}) });
  }
  submenuItems.push({ id: '__sepCustom', separator: true }, { id: 'customFilter', label: `${text('customFilter')}…`, ...(anyCustom ? { checked: single === null } : {}) });
  const closeSubmenu = (refocus: boolean): void => {
    setSubmenu(null);
    if (refocus) conditionsItemRef.current?.focus({ preventScroll: true });
  };

  const template = (index: 0 | 1): ReactNode => {
    if (!def.renderFilter || (index === 1 && !custom)) return null;
    const d = index === 0 ? first : second;
    const set = index === 0 ? setFirst : setSecond;
    const tv = index === 0 ? templateValue : templateValue2;
    const c = index === 0 ? c1 : c2;
    return def.renderFilter({
      column: columnInfo(column),
      field: columnId,
      editorProps: filterEditorProps(column),
      operators,
      operator: d.operator,
      value: tv ?? c?.value ?? null,
      setOperator: (operator) => set({ ...d, operator }),
      setValue: (value) => (index === 0 ? setTemplateValue : setTemplateValue2)(value),
      apply: (value) => (index === 0 ? apply(value) : apply(undefined, value)),
      clear: () => clear(),
    });
  };
  const editorProps = { column, operators, text, codeOptions, picker: dateColumn ? (pickerChunk?.DateEditor ?? null) : null, layout: custom ? ('row' as const) : ('stack' as const) };
  const predicateChoice = (
    <div className="salmon-data-grid-filter-menu__predicate" role="radiogroup" aria-label={`${text('and')} / ${text('or')}`}>
      <label>
        <input type="radio" className="salmon-data-grid-check" name={`${id}-predicate`} checked={predicate === 'and'} onChange={() => setPredicate('and')} />
        {text('and')}
      </label>
      <label>
        <input type="radio" className="salmon-data-grid-check" name={`${id}-predicate`} checked={predicate === 'or'} onChange={() => setPredicate('or')} />
        {text('or')}
      </label>
      {matchCaseShown ? (
        <label className="salmon-data-grid-filter-menu__match-case">
          <input type="checkbox" className="salmon-data-grid-check" checked={matchCase} onChange={(e) => setMatchCase(e.currentTarget.checked)} />
          {text('matchCase')}
        </label>
      ) : null}
    </div>
  );
  const okButton = (
    <button type="button" className="salmon-data-grid-button salmon-data-grid-button--primary" disabled={!canApply} onClick={() => apply()}>
      {text('ok')}
    </button>
  );
  const cancelButton = (
    <button type="button" className="salmon-data-grid-button" onClick={() => chrome.close()}>
      {text('cancel')}
    </button>
  );
  const clearButton = (
    <button type="button" className="salmon-data-grid-button" onClick={() => clear()}>
      {text('clear')}
    </button>
  );
  const popoverProps = {
    anchor,
    container,
    rtl: instance.rtl,
    role: 'dialog' as const,
    // Below its header with a shorter value list rather than above over the grid, while the room below is usable.
    fit: 'shrink' as const,
    style: instance.props.styles?.filterMenu,
    onDismiss: (reason: 'outside' | 'escape' | 'tab') => chrome.close(reason !== 'outside'),
    onKeyDown,
    elementRef: popoverRef,
  };

  if (custom) {
    return (
      <DataGridPopover
        {...popoverProps}
        label={text('customFilter')}
        className={joinClass('salmon-data-grid-filter-menu salmon-data-grid-custom-filter', instance.props.classNames?.filterMenu)}
        dataAttributes={{ 'data-ui': ui, 'data-column-id': columnId, 'data-dialog': 'custom' }}
      >
        <h2 className="salmon-data-grid-custom-filter__title">{text('customFilter')}</h2>
        <div className="salmon-data-grid-custom-filter__caption">
          <p>{text('customFilterCaption')}</p>
          <p className="salmon-data-grid-custom-filter__column">{column.headerText}</p>
        </div>
        <ConditionEditor {...editorProps} draft={first} onChange={setFirst} selectRef={firstRef} template={template(0)} index={0} />
        {predicateChoice}
        <ConditionEditor {...editorProps} draft={second} onChange={setSecond} selectRef={null} template={template(1)} index={1} />
        <div className="salmon-data-grid-dialog__actions">
          {okButton}
          {cancelButton}
        </div>
      </DataGridPopover>
    );
  }

  return (
    <DataGridPopover
      {...popoverProps}
      label={text('filterMenuLabel', { column: column.headerText })}
      className={joinClass('salmon-data-grid-filter-menu', instance.props.classNames?.filterMenu)}
      dataAttributes={{ 'data-ui': ui, 'data-column-id': columnId, ...(unavailable ? { 'data-values': 'unavailable' } : {}) }}
    >
      {excel ? (
        <PanelMenu
          items={panelItems}
          label={text('filterMenuLabel', { column: column.headerText })}
          rtl={instance.rtl}
          menuRef={itemsRef}
          submenuRef={conditionsItemRef}
          submenuOpen={submenu !== null}
          onActivate={runPanelItem}
          onHoverSubmenu={(el) => setSubmenu(el ? rectOf(el) : null)}
        />
      ) : null}
      {excel && submenu ? (
        <DataGridMenu
          items={submenuItems}
          anchor={submenu}
          container={container}
          rtl={instance.rtl}
          label={keys.conditions ? text(keys.conditions) : ''}
          className="salmon-data-grid-filter-menu__operators"
          side="inline"
          insideRefs={[conditionsItemRef]}
          onAction={(item, eventSource) => openCustom(item.id === 'customFilter' ? null : item.id.slice(3), eventSource)}
          onClose={(reason) => closeSubmenu(reason !== 'outside')}
        />
      ) : null}
      {checklist && unavailable ? (
        <p className="salmon-data-grid-filter-menu__empty salmon-data-grid-filter-menu__unavailable">{text('filterValuesUnavailable')}</p>
      ) : checklist ? (
        <>
          <input
            ref={searchRef}
            className="salmon-data-grid-input salmon-data-grid-filter-menu__search"
            type="search"
            aria-label={text('searchValues')}
            placeholder={text('search')}
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          {remote && remoteFacet.error !== null && !facet ? (
            <p className="salmon-data-grid-filter-menu__empty" role="alert">
              {text('dataErrorTitle')}{' '}
              <button type="button" className="salmon-data-grid-button" onClick={remoteFacet.retry}>
                {text('retry')}
              </button>
            </p>
          ) : remote && !facet ? (
            <FilterValuesLoading indicator={settings?.loadingIndicator} label={`${text('loading')}…`} />
          ) : (
            <>
              <label className="salmon-data-grid-filter-menu__all">
                <input
                  type="checkbox"
                  className="salmon-data-grid-check"
                  checked={allState === true}
                  ref={(el) => {
                    if (el) el.indeterminate = allState === 'mixed';
                  }}
                  onChange={toggleAll}
                />
                {text('selectAll')}
              </label>
              <FacetList
                id={id}
                values={values}
                total={total}
                resetKey={search}
                draft={active}
                blankLabel={text('blank')}
                emptyLabel={text('noMatches')}
                label={text('filterMenuLabel', { column: column.headerText })}
                onToggle={toggle}
                onLoadMore={canLoadMore ? loadMore : undefined}
              />
            </>
          )}
        </>
      ) : (
        <ConditionEditor {...editorProps} draft={first} onChange={setFirst} selectRef={firstRef} template={template(0)} index={0} />
      )}
      {/* Excel: OK / Cancel (Clear is the "Clear filter" item); checklist: OK / Clear, as Syncfusion's CheckBox filter;
          menu: OK / Clear / Cancel. Without a value list only the button that still does something stays. */}
      <div className="salmon-data-grid-dialog__actions">
        {checklist && unavailable ? null : okButton}
        {ui === 'checklist' || ui === 'menu' ? clearButton : null}
        {ui === 'checklist' ? null : cancelButton}
      </div>
    </DataGridPopover>
  );
}

/** One item of the Excel filter panel's menu. */
interface PanelItem {
  readonly id: 'sortAscending' | 'sortDescending' | 'clearFilter' | 'conditions';
  readonly label: string;
  readonly disabled?: boolean;
  /** Sort items: the column's current direction (`menuitemradio`). */
  readonly checked?: boolean;
  /** A separator above the item. */
  readonly separator?: boolean;
  /** Opens the operator submenu. */
  readonly submenu?: boolean;
  /** The conditions item while a custom condition is applied (a check in its icon slot). */
  readonly marked?: boolean;
}

/**
 * The menu at the top of the Excel filter panel (sort items, Clear filter,
 * the conditions submenu): a `role="menu"` inside the dialog with a roving
 * tab stop, ArrowUp/Down (Home/End) between items, Enter/Space to run one,
 * ArrowRight (ArrowLeft in RTL) or Enter to open the submenu. Tab leaves it for
 * the search box, the list and the buttons.
 */
function PanelMenu(props: {
  items: readonly PanelItem[];
  label: string;
  rtl: boolean;
  menuRef: React.RefObject<HTMLDivElement | null>;
  submenuRef: React.RefObject<HTMLDivElement | null>;
  submenuOpen: boolean;
  onActivate: (id: PanelItem['id'], source: DataGridEventSource, el: HTMLElement) => void;
  onHoverSubmenu: (el: HTMLElement | null) => void;
}) {
  const { items, rtl } = props;
  const icons = useDataGridIcons();
  const enabledAt = (i: number): boolean => !(items[i] as PanelItem).disabled;
  const [active, setActive] = useState(() => Math.max(0, items.findIndex((_, i) => enabledAt(i))));
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  // Hover intent of the submenu item (pointer transient: a ref, never React state).
  const hover = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(hover.current), []);
  const focusAt = (i: number): void => {
    setActive(i);
    refs.current[i]?.focus({ preventScroll: true });
  };
  const move = (from: number, step: 1 | -1): number => {
    const n = items.length;
    for (let k = 1; k <= n; k++) {
      const i = (((from + step * k) % n) + n) % n;
      if (enabledAt(i)) return i;
    }
    return from;
  };
  const run = (i: number, source: DataGridEventSource): void => {
    const item = items[i];
    const el = refs.current[i];
    if (!item || item.disabled || !el) return;
    clearTimeout(hover.current);
    props.onActivate(item.id, source, el);
  };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    let handled = true;
    switch (event.key) {
      case 'ArrowDown':
        focusAt(move(active, 1));
        break;
      case 'ArrowUp':
        focusAt(move(active, -1));
        break;
      case 'Home':
        focusAt(move(-1, 1));
        break;
      case 'End':
        focusAt(move(items.length, -1));
        break;
      case 'Enter':
      case ' ':
        run(active, 'keyboard');
        break;
      default:
        if (event.key === forward && items[active]?.submenu) run(active, 'keyboard');
        else handled = false;
    }
    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
  return (
    <div ref={props.menuRef} role="menu" aria-label={props.label} className="salmon-data-grid-filter-menu__items" onKeyDown={onKeyDown}>
      {items.map((item, i) => {
        const radio = item.checked !== undefined;
        const icon = item.id === 'conditions' ? (item.marked ? 'check' : null) : item.id === 'clearFilter' ? 'clearFilter' : item.id;
        return (
          <div key={item.id} role="none" className="salmon-data-grid-filter-menu__item-row" data-separator={item.separator ? '' : undefined}>
            <div
              ref={(el) => {
                refs.current[i] = el;
                if (item.submenu) props.submenuRef.current = el;
              }}
              role={radio ? 'menuitemradio' : 'menuitem'}
              aria-checked={radio ? item.checked : undefined}
              aria-disabled={item.disabled ? true : undefined}
              aria-haspopup={item.submenu ? 'menu' : undefined}
              aria-expanded={item.submenu ? props.submenuOpen : undefined}
              tabIndex={i === active ? 0 : -1}
              className="salmon-data-grid-menu__item"
              data-item-id={item.id}
              data-checked={item.checked ? '' : undefined}
              onFocus={() => setActive(i)}
              onPointerEnter={(event) => {
                if (event.pointerType === 'touch') return;
                clearTimeout(hover.current);
                const el = event.currentTarget;
                // Resting on the conditions item opens its submenu; another item closes an open one.
                if (item.submenu) hover.current = setTimeout(() => props.onHoverSubmenu(el), SUBMENU_HOVER_MS);
                else if (props.submenuOpen) hover.current = setTimeout(() => props.onHoverSubmenu(null), SUBMENU_HOVER_MS);
              }}
              onPointerLeave={() => clearTimeout(hover.current)}
              onClick={(event) => {
                setActive(i);
                run(i, event.detail === 0 ? 'keyboard' : (event.nativeEvent as PointerEvent).pointerType === 'touch' ? 'touch' : 'pointer');
              }}
            >
              <span className="salmon-data-grid-menu__icon salmon-data-grid-filter-menu__icon" aria-hidden="true" data-icon={icon ?? undefined} data-custom-icon={icon ? customIcon(icons, icon) : undefined}>
                {icon ? icons?.[icon] : null}
              </span>
              <span className="salmon-data-grid-menu__text">{item.label}</span>
              {item.submenu ? (
                <span className="salmon-data-grid-menu__submenu-arrow" aria-hidden="true" data-custom-icon={customIcon(icons, 'submenu')}>
                  {icons?.submenu}
                </span>
              ) : radio ? (
                <span className="salmon-data-grid-menu__check" aria-hidden="true" data-checked={item.checked ? '' : undefined} data-custom-icon={customIcon(icons, 'check')}>
                  {item.checked ? icons?.check : null}
                </span>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Operator select plus the typed value editor(s): text, number, date and date
 * time (the grid's date editor once its chunk loaded), a true/false select for
 * booleans, a dropdown of the column's values for a formatted code column's
 * Equal / Not equal, two editors for `between`. `layout: 'row'` (the custom
 * filter dialog) puts the operator and the value side by side.
 */
function ConditionEditor(props: {
  column: CompiledColumn<unknown>;
  operators: readonly string[];
  draft: ConditionDraft;
  onChange: (draft: ConditionDraft) => void;
  text: DataGridInstance<unknown>['interaction']['text'];
  selectRef: React.RefObject<HTMLSelectElement | null> | null;
  template: ReactNode;
  index: number;
  codeOptions: readonly CodeOption[] | null;
  picker: DatePickerChunk['DateEditor'] | null;
  layout: 'stack' | 'row';
}) {
  const { column, text, draft, onChange, picker: Picker } = props;
  const bool = valueTypeOf(column) === 'boolean';
  const type = inputTypeOf(column);
  const suffix = props.index === 0 ? '' : ' 2';
  const editorProps = filterEditorProps(column);
  const withTime = column.type === 'datetime';
  const input = (value: string, label: string, placeholder: string, set: (v: string) => void, key: string) =>
    Picker ? (
      <Picker
        key={key}
        ctx={{
          value: value === '' ? null : value,
          setValue: (v: unknown) => set(dateDraftText(v, withTime)),
          placement: 'dialog',
          editorProps: editorProps as DataGridEditorProps,
        } as unknown as DataGridEditorContext<unknown>}
        input={{ 'aria-label': label, 'data-filter-value': '', ...editorProps, className: editorClassName('salmon-data-grid-input', editorProps) } as DateEditorInput}
        withTime={withTime}
        // Date-only values are UTC days (the column parser's ISO dates); date-times are wall times, as typed before.
        utc={!withTime}
      />
    ) : (
      <input
        key={key}
        aria-label={label}
        type={type}
        step={type === 'number' ? 'any' : undefined}
        placeholder={placeholder}
        data-filter-value=""
        value={value}
        onChange={(e) => set(e.target.value)}
        {...editorProps}
        className={editorClassName('salmon-data-grid-input', editorProps)}
      />
    );
  const codes = props.codeOptions && CODE_OPERATORS.has(draft.operator) ? props.codeOptions : null;
  return (
    <div className="salmon-data-grid-filter-menu__condition" data-index={props.index} data-layout={props.layout}>
      <select ref={props.selectRef ?? undefined} className="salmon-data-grid-input" aria-label={`${text('filterOperator')}${suffix}`} value={draft.operator} onChange={(e) => onChange({ ...draft, operator: e.target.value })}>
        {props.operators.map((op) => (
          <option key={op} value={op}>
            {operatorLabel(text, op)}
          </option>
        ))}
      </select>
      {NO_VALUE_OPERATORS.has(draft.operator) ? null : props.template ? (
        <div className="salmon-data-grid-filter-menu__template">{props.template}</div>
      ) : bool ? (
        <select aria-label={`${text('filterValue')}${suffix}`} data-filter-value="" value={draft.text || 'true'} onChange={(e) => onChange({ ...draft, text: e.target.value })} {...editorProps} className={editorClassName('salmon-data-grid-input', editorProps)}>
          <option value="true">{text('true')}</option>
          <option value="false">{text('false')}</option>
        </select>
      ) : codes ? (
        <select aria-label={`${text('filterValue')}${suffix}`} data-filter-value="" value={draft.text} onChange={(e) => onChange({ ...draft, text: e.target.value })} {...editorProps} className={editorClassName('salmon-data-grid-input', editorProps)}>
          {/* An empty first choice: the condition stays incomplete (OK disabled) until a value is picked. */}
          <option value="">{typeof editorProps['placeholder'] === 'string' ? editorProps['placeholder'] : text('filterValuePlaceholder')}</option>
          {codes.map((o) => (
            <option key={o.text} value={o.text}>
              {o.label}
            </option>
          ))}
        </select>
      ) : draft.operator === 'between' ? (
        <div className="salmon-data-grid-filter-menu__range">
          {input(draft.text, `${text('filterFrom')}${suffix}`, text('filterFrom'), (v) => onChange({ ...draft, text: v }), 'from')}
          {input(draft.text2, `${text('filterTo')}${suffix}`, text('filterTo'), (v) => onChange({ ...draft, text2: v }), 'to')}
        </div>
      ) : (
        input(draft.text, `${text('filterValue')}${suffix}`, text('filterValuePlaceholder'), (v) => onChange({ ...draft, text: v }), 'value')
      )}
    </div>
  );
}

/**
 * Virtualized checklist: `role="listbox"` with
 * `aria-activedescendant`, only the rows in view (plus overscan) mounted, so
 * opening on 100k distinct values and filtering it per keystroke stay cheap.
 * `values` is the loaded prefix of `total` values; reaching its end (scroll
 * or keys) asks for the next page (`onLoadMore`).
 */
function FacetList(props: {
  id: string;
  values: readonly FacetValue[];
  total: number;
  /** A new key (search text) scrolls back to the top; loading more pages keeps the position. */
  resetKey: string;
  draft: Draft;
  blankLabel: string;
  emptyLabel: string;
  label: string;
  onToggle: (value: FacetValue) => void;
  onLoadMore: (() => void) | undefined;
}) {
  const { values, draft, id, onLoadMore } = props;
  const listRef = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(0);
  const [active, setActive] = useState(0);
  const count = values.length;
  const visible = Math.ceil(LIST_HEIGHT / ITEM_HEIGHT);
  const first = Math.max(0, Math.min(start, Math.max(0, count - visible)) - OVERSCAN);
  const last = Math.min(count, first + visible + OVERSCAN * 2);
  const activeIndex = Math.min(active, Math.max(0, count - 1));

  useLayoutEffect(() => {
    // A new value set (search) starts at the top.
    const el = listRef.current;
    if (el) el.scrollTop = 0;
    setStart(0);
    setActive(0);
  }, [props.resetKey]);

  // The next page loads while its rows are still an overscan away.
  const nearEnd = (index: number): void => {
    if (onLoadMore && index + visible + OVERSCAN >= count) onLoadMore();
  };
  const onScroll = (): void => {
    const el = listRef.current;
    if (!el) return;
    const next = Math.floor(Math.max(0, el.scrollTop - blockInset(el)) / ITEM_HEIGHT);
    nearEnd(next);
    // Re-render only when the mounted window moves by a few rows.
    if (Math.abs(next - start) >= 2 || next === 0) setStart(next);
  };
  const reveal = (index: number): void => {
    const el = listRef.current;
    if (!el) return;
    // Offsets count from the first row; the list inset stays around the revealed row.
    const top = index * ITEM_HEIGHT;
    const viewport = el.clientHeight - 2 * blockInset(el);
    if (top < el.scrollTop) el.scrollTop = top;
    // The list is shorter than LIST_HEIGHT in a dialog limited to the room below its header.
    else if (top + ITEM_HEIGHT > el.scrollTop + viewport) el.scrollTop = top + ITEM_HEIGHT - viewport;
    setStart(Math.floor(el.scrollTop / ITEM_HEIGHT));
  };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    let next = activeIndex;
    switch (event.key) {
      case 'ArrowDown':
        next = Math.min(count - 1, activeIndex + 1);
        break;
      case 'ArrowUp':
        next = Math.max(0, activeIndex - 1);
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = count - 1;
        break;
      case 'PageDown':
        next = Math.min(count - 1, activeIndex + visible);
        break;
      case 'PageUp':
        next = Math.max(0, activeIndex - visible);
        break;
      case ' ': {
        const v = values[activeIndex];
        if (v) props.onToggle(v);
        event.preventDefault();
        return;
      }
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
    reveal(next);
    nearEnd(next);
  };
  const rows: ReactNode[] = [];
  for (let i = first; i < last; i++) {
    const v = values[i] as FacetValue;
    rows.push(<FacetOption key={v.key} id={`${id}-o${i}`} index={i} total={props.total} value={v} checked={isChecked(draft, v)} active={i === activeIndex} blankLabel={props.blankLabel} onToggle={props.onToggle} onActivate={setActive} />);
  }
  return (
    <div
      ref={listRef}
      className="salmon-data-grid-facet-list"
      role="listbox"
      aria-multiselectable="true"
      aria-label={props.label}
      aria-activedescendant={count ? `${id}-o${activeIndex}` : undefined}
      tabIndex={0}
      // The rows' viewport and the list's 4px inset above and below it (data-grid.css).
      style={{ height: `calc(${LIST_HEIGHT}px + 2 * var(--salmon-space-2, 4px))` }}
      onScroll={onScroll}
      onKeyDown={onKeyDown}
      data-count={count}
      data-total={props.total}
    >
      {count === 0 ? (
        <div className="salmon-data-grid-facet-list__empty" role="presentation">
          {props.emptyLabel}
        </div>
      ) : (
        <div className="salmon-data-grid-facet-list__sizer" role="presentation" style={{ height: count * ITEM_HEIGHT }}>
          <div role="presentation" style={{ transform: `translateY(${first * ITEM_HEIGHT}px)` }}>
            {rows}
          </div>
        </div>
      )}
    </div>
  );
}

const FacetOption = memo(function FacetOption(props: {
  id: string;
  index: number;
  total: number;
  value: FacetValue;
  checked: boolean;
  active: boolean;
  blankLabel: string;
  onToggle: (value: FacetValue) => void;
  onActivate: (index: number) => void;
}) {
  const v = props.value;
  return (
    <div
      id={props.id}
      role="option"
      aria-selected={props.checked}
      aria-setsize={props.total}
      aria-posinset={props.index + 1}
      className="salmon-data-grid-facet-list__option"
      data-active={props.active ? '' : undefined}
      onClick={() => {
        props.onActivate(props.index);
        props.onToggle(v);
      }}
    >
      <span className="salmon-data-grid-checkbox" aria-hidden="true" data-checked={props.checked ? '' : undefined} />
      <span className="salmon-data-grid-facet-list__label">{v.blank ? props.blankLabel : v.label}</span>
      <span className="salmon-data-grid-facet-list__count">{v.count}</span>
    </div>
  );
});

// ---------------------------------------------------------------------------
// Column chooser
// ---------------------------------------------------------------------------

interface ChooserNode {
  readonly column: CompiledColumn<unknown>;
  readonly depth: number;
  readonly leaves: readonly ColumnId[];
  readonly search: string;
}

/** Lowercased search text; accents folded (NFD without combining marks) with `ignoreAccents`. */
function foldText(text: string, ignoreAccents: boolean): string {
  const t = text.toLowerCase();
  return ignoreAccents ? t.normalize('NFD').replace(/\p{M}/gu, '') : t;
}

function matches(text: string, query: string, operator: NonNullable<DataGridColumnChooser['searchOperator']>, ignoreAccents: boolean): boolean {
  if (!query) return true;
  const t = foldText(text, ignoreAccents);
  const q = foldText(query, ignoreAccents);
  switch (operator) {
    case 'startsWith':
      return t.startsWith(q);
    case 'endsWith':
      return t.endsWith(q);
    case 'equal':
      return t === q;
    default:
      return t.includes(q);
  }
}

function ColumnChooser({ instance, anchor, container }: { instance: DataGridInstance<unknown>; anchor: AnchorRect; container: Element }) {
  const chrome = instance.chrome;
  const engine = instance.engine;
  const text = useDataGridText();
  const settings: DataGridColumnChooser<unknown> = typeof instance.props.columnChooser === 'object' ? instance.props.columnChooser : {};
  const operator = settings.searchOperator ?? 'contains';
  const immediate = settings.mode === 'immediate';
  const searchable = settings.searchable !== false;
  const ignoreAccents = settings.ignoreAccents === true;
  const delay = Math.max(0, settings.debounce ?? 0);
  const columns = useEngineSelector(instance, (s) => s.columns);
  // Tree nodes: groups list their chooser leaves; leaves are in definition order.
  const nodes = useMemo(() => {
    const out: ChooserNode[] = [];
    const leavesOf = (col: CompiledColumn<unknown>): ColumnId[] => {
      if (col.leaf) return col.flags.showInColumnChooser && !instance.interaction.isSelectionColumn(col) ? [col.columnId] : [];
      return col.children.flatMap((c) => {
        const child = columns.byId.get(c);
        return child ? leavesOf(child) : [];
      });
    };
    for (const col of columns.tree) {
      const leaves = leavesOf(col);
      if (leaves.length) out.push({ column: col, depth: col.depth, leaves, search: col.headerText });
    }
    return out;
  }, [columns, instance]);
  const leafIds = useMemo(() => nodes.filter((n) => n.column.leaf).map((n) => n.column.columnId), [nodes]);
  const [draft, setDraft] = useState<Readonly<Record<ColumnId, boolean>>>(() => {
    const out: Record<ColumnId, boolean> = {};
    const live = engine.getModuleState<ColumnsState>('columns') as ColumnsState;
    for (const id of leafIds) out[id] = isColumnVisible(columns.byId.get(id) as CompiledColumn<unknown>, live);
    return out;
  });
  // `input` is the search box text; `query` the text the list is filtered by (after `debounce`).
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    (searchRef.current ?? listRef.current?.querySelector<HTMLElement>('input'))?.focus({ preventScroll: true });
  }, []);
  useEffect(
    () => () => {
      if (searchTimer.current !== null) clearTimeout(searchTimer.current);
    },
    [],
  );
  const search = (value: string, now = false): void => {
    setInput(value);
    if (searchTimer.current !== null) clearTimeout(searchTimer.current);
    searchTimer.current = null;
    if (now || delay === 0) setQuery(value);
    else searchTimer.current = setTimeout(() => setQuery(value), delay);
  };

  // A node shows when it or any descendant leaf matches; groups show when a leaf under them matches.
  const shown = useMemo(() => {
    const set = new Set<ColumnId>();
    if (!query) return null;
    for (const n of nodes) {
      if (!n.column.leaf) continue;
      if (matches(n.search, query, operator, ignoreAccents)) {
        set.add(n.column.columnId);
        for (const p of n.column.path) set.add(p);
      }
    }
    for (const n of nodes) if (!n.column.leaf && matches(n.search, query, operator, ignoreAccents)) for (const id of n.leaves) set.add(id), set.add(n.column.columnId);
    return set;
  }, [nodes, query, operator, ignoreAccents]);

  const commit = (next: Readonly<Record<ColumnId, boolean>>): void => {
    const changes: Record<ColumnId, boolean | null> = {};
    const live = engine.getModuleState<ColumnsState>('columns') as ColumnsState;
    let any = false;
    for (const id of leafIds) {
      const col = columns.byId.get(id) as CompiledColumn<unknown>;
      const now = isColumnVisible(col, live);
      if (resetIds.current.has(id)) {
        if (id in live.visibility || live.keepShown?.includes(id)) {
          changes[id] = null;
          any = true;
        }
      } else if ((next[id] ?? now) !== now) {
        changes[id] = next[id] as boolean;
        any = true;
      }
    }
    if (any) {
      instance.dispatchFrom('pointer', { type: 'columns.setVisibility', visibility: changes });
      const total = leafIds.length;
      const visible = leafIds.filter((id) => next[id]).length;
      instance.interaction.announce(text('columnsShown', { shown: visible, total: total }));
    }
  };
  const touched = useRef(false);
  /** Columns that Reset returned to their definition and no checkbox changed since. */
  const resetIds = useRef<Set<ColumnId>>(new Set());
  // Stable for the memoized rows: a search keystroke re-renders only rows whose `hidden` flips.
  const update = useCallback((ids: readonly ColumnId[], value: boolean): void => {
    touched.current = true;
    for (const id of ids) resetIds.current.delete(id);
    setDraft((prev) => {
      const next = { ...prev };
      for (const id of ids) next[id] = value;
      // At least one column stays visible.
      return Object.values(next).some(Boolean) ? next : prev;
    });
  }, []);
  useEffect(() => {
    if (immediate && touched.current) {
      touched.current = false;
      commit(draft);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, immediate]);
  const visibleLeaves = shown ? leafIds.filter((id) => shown.has(id)) : leafIds;
  const checkedVisible = visibleLeaves.filter((id) => draft[id]).length;
  const allState = checkedVisible === 0 ? false : checkedVisible === visibleLeaves.length ? true : 'mixed';
  const anyChecked = leafIds.some((id) => draft[id]);
  const apply = (): void => {
    commit(draft);
    chrome.close();
  };
  // `showResetButton`: the definition visibility (`!column.hidden`) at the current breakpoint, the state without runtime overrides.
  const reset = (): void => {
    const narrow = (engine.getModuleState<ColumnsState>('columns') as ColumnsState).narrow;
    const shownByDefault = leafIds.filter((id) => !(columns.byId.get(id) as CompiledColumn<unknown>).def.hidden && !narrow?.includes(id));
    update(shownByDefault, true);
    update(leafIds.filter((id) => !shownByDefault.includes(id)), false);
    resetIds.current = new Set(leafIds);
  };
  const resetButton: ReactNode = settings.showResetButton ? (
    <button type="button" className="salmon-data-grid-button salmon-data-grid-column-chooser__reset" onClick={reset}>
      {text('resetColumns')}
    </button>
  ) : null;

  const body: ReactNode = (
    <>
      {searchable ? (
        <input
          ref={searchRef}
          type="search"
          className="salmon-data-grid-input salmon-data-grid-column-chooser__search"
          aria-label={text('searchColumns')}
          placeholder={text('searchColumns')}
          value={input}
          onChange={(e) => search(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') search(e.currentTarget.value, true);
          }}
        />
      ) : null}
      <label className="salmon-data-grid-column-chooser__all">
        <input
          type="checkbox"
          className="salmon-data-grid-check"
          checked={allState === true}
          ref={(el) => {
            if (el) el.indeterminate = allState === 'mixed';
          }}
          onChange={() => update(visibleLeaves, allState !== true)}
        />
        {text('selectAll')}
      </label>
      <div className="salmon-data-grid-column-chooser__list" role="group" aria-label={text('chooseColumns')} ref={listRef}>
        {nodes.map((n) => (
          <ChooserRow
            key={n.column.columnId}
            node={n}
            hidden={shown !== null && !shown.has(n.column.columnId)}
            state={n.column.leaf ? (draft[n.column.columnId] ?? false) : groupState(n.leaves, draft)}
            onChange={update}
          />
        ))}
        {visibleLeaves.length === 0 ? <p className="salmon-data-grid-column-chooser__empty">{text('noMatches')}</p> : null}
      </div>
    </>
  );
  const footer: ReactNode = immediate ? (
    resetButton && <div className="salmon-data-grid-dialog__actions">{resetButton}</div>
  ) : (
    <div className="salmon-data-grid-dialog__actions">
      {resetButton}
      <button type="button" className="salmon-data-grid-button salmon-data-grid-button--primary" disabled={!anyChecked} onClick={apply}>
        {text('ok')}
      </button>
      <button type="button" className="salmon-data-grid-button" onClick={() => chrome.close()}>
        {text('cancel')}
      </button>
    </div>
  );
  // The render context is built only when a render prop is set.
  const { renderChooser, renderHeader, renderFooter } = settings;
  const context = (defaultContent: ReactNode): DataGridColumnChooserContext<unknown> => ({
    columns: leafIds.map((id) => {
      const column = columns.byId.get(id) as CompiledColumn<unknown>;
      return { field: id, header: column.headerText, hidden: draft[id] !== true, matches: shown === null || shown.has(id), column: columnInfo(column) };
    }),
    searchText: query,
    setSearchText: (value) => search(value, true),
    setHidden: (fields, hidden) => update(typeof fields === 'string' ? [fields] : fields, !hidden),
    apply,
    close: () => chrome.close(),
    defaultContent,
  });
  return (
    <DataGridPopover
      anchor={anchor}
      container={container}
      rtl={instance.rtl}
      role="dialog"
      label={text('chooseColumns')}
      className="salmon-data-grid-column-chooser"
      onDismiss={(reason) => chrome.close(reason !== 'outside')}
    >
      {renderHeader ? <div className="salmon-data-grid-column-chooser__header">{renderHeader(context(null))}</div> : null}
      {renderChooser ? <div className="salmon-data-grid-column-chooser__custom">{renderChooser(context(body))}</div> : body}
      {renderFooter ? <div className="salmon-data-grid-column-chooser__footer">{renderFooter(context(footer))}</div> : footer}
    </DataGridPopover>
  );
}

function groupState(leaves: readonly ColumnId[], draft: Readonly<Record<ColumnId, boolean>>): boolean | 'mixed' {
  let on = 0;
  for (const id of leaves) if (draft[id]) on++;
  return on === 0 ? false : on === leaves.length ? true : 'mixed';
}

const ChooserRow = memo(function ChooserRow(props: { node: ChooserNode; hidden: boolean; state: boolean | 'mixed'; onChange: (ids: readonly ColumnId[], value: boolean) => void }) {
  const { node, state } = props;
  return (
    <label className="salmon-data-grid-column-chooser__item" hidden={props.hidden} style={{ paddingInlineStart: node.depth * 16 + 4 }} data-column-id={node.column.columnId} data-group={node.column.leaf ? undefined : ''}>
      <input
        type="checkbox"
        className="salmon-data-grid-check"
        checked={state === true}
        ref={(el) => {
          if (el) el.indeterminate = state === 'mixed';
        }}
        onChange={() => props.onChange(node.leaves, state !== true)}
      />
      {node.column.headerText}
    </label>
  );
});

export type { DataGridMenuItem };
// Touch multi-sort popup, rendered by `DataGridOverlays` next to the open overlay.
export { TouchSortPopup } from './touch-sort-popup.js';

/** Chunking hub: keeps the static graph in one chunk. Never called. */
export { DataGrid as hub } from './DataGrid.js';
