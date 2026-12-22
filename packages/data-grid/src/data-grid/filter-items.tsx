'use client';

// The filter menu of a column with its own choices (`filter.items`, as a list
// or a tree), with one choice at a time (`filter.multiple: false`), or drawn by
// the app (`renderFilterMenu`). The draft is local to the open menu; OK writes
// one `in` condition. A lazy chunk of its own, loaded by the overlay chunk.

import { getColumnFilters, type ColumnFacet, type ColumnId, type CompiledColumn, type FacetOptions, type FilterEntry, type Json } from '@salmonui/data-grid/engine';
import type { DataGridEventSource } from '@salmonui/core/internal/events';
import { useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import type { DataGridInstance } from './instance.js';
// Shared code comes through the overlay chunk only (see overlays.tsx).
import { barOperatorFor, columnInfo, DataGridPopover, DEFAULT_CHECKLIST_PAGE_SIZE, filteringOf, filterSource, FilterValuesLoading, gridFilters, isRemoteFacet, useRemoteFacet } from './overlays.js';
import type { AnchorRect } from './popover.js';
import type { DataGridFilterCondition, DataGridFilterItem, DataGridFilterOperator } from './query-types.js';
import type { DataGridColumn } from './types.js';

interface MenuProps {
  readonly instance: DataGridInstance<unknown>;
  readonly columnId: ColumnId;
  readonly anchor: AnchorRect;
  readonly container: Element;
  readonly source: DataGridEventSource;
}

const FOCUSABLE = 'input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const keyOf = (value: Json | undefined): string => JSON.stringify(value ?? null);

function appliedOf(instance: DataGridInstance<unknown>, columnId: ColumnId): DataGridFilterCondition[] {
  return gridFilters(getColumnFilters(instance.engine.getSnapshot().query.filters as readonly FilterEntry[], columnId) as never) as DataGridFilterCondition[];
}

export function FilterItemsMenu(props: MenuProps) {
  const { instance, columnId, source } = props;
  const chrome = instance.chrome;
  const text = instance.interaction.text;
  const column = chrome.column(columnId) as CompiledColumn<unknown>;
  const custom = (column.def as DataGridColumn<unknown>).renderFilterMenu !== undefined;
  const popoverRef = useRef<HTMLDivElement | null>(null);
  // Once per opening (the ref survives StrictMode's effect replay).
  const opened = useRef(false);
  useLayoutEffect(() => {
    if (opened.current) return;
    opened.current = true;
    popoverRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });
    chrome.filterMenuOpened(columnId, 'menu', source);
  }, [chrome, columnId, source]);
  const className = instance.props.classNames?.filterMenu;
  return (
    <DataGridPopover
      anchor={props.anchor}
      container={props.container}
      rtl={instance.rtl}
      role="dialog"
      fit="shrink"
      style={instance.props.styles?.filterMenu}
      label={text('filterMenuLabel', { column: column.headerText })}
      className={className ? `salmon-data-grid-filter-menu ${className}` : 'salmon-data-grid-filter-menu'}
      dataAttributes={{ 'data-ui': custom ? 'custom' : 'items', 'data-column-id': columnId }}
      onDismiss={(reason) => chrome.close(reason !== 'outside')}
      elementRef={popoverRef}
    >
      {custom ? <CustomMenu instance={instance} column={column} /> : <Choices instance={instance} column={column} />}
    </DataGridPopover>
  );
}

function CustomMenu({ instance, column }: { instance: DataGridInstance<unknown>; column: CompiledColumn<unknown> }): ReactNode {
  const { chrome } = instance;
  const columnId = column.columnId;
  const [applied, setApplied] = useState(() => appliedOf(instance, columnId));
  const first = applied[0];
  const [draft, setDraft] = useState<{ value: Json; operator: DataGridFilterOperator | undefined }>(() => ({ value: first?.value ?? null, operator: first?.operator }));
  // `setFilter` then `confirm` in one handler: confirm reads the draft just set.
  const latest = useRef(draft);
  const finish = (close: boolean | undefined): void => {
    if (close === false) setApplied(appliedOf(instance, columnId));
    else chrome.close();
  };
  const change = (value: Json, operator?: DataGridFilterOperator): void => {
    latest.current = { value, operator };
    setDraft(latest.current);
  };
  return (column.def as DataGridColumn<unknown>).renderFilterMenu?.({
    column: columnInfo(column),
    field: columnId,
    filters: applied,
    value: draft.value,
    setFilter: change,
    confirm: (options) => {
      const { value, operator } = latest.current;
      const empty = value === null || value === '' || (Array.isArray(value) && value.length === 0);
      // An operator without a value (`isEmpty`) is a filter of its own.
      if (empty && !operator?.startsWith('is')) instance.dispatchFrom('pointer', { type: 'filter.remove', columnId });
      else
        instance.dispatchFrom('pointer', {
          type: 'filter.byColumn',
          columnId,
          operator: operator ?? (Array.isArray(value) ? 'in' : barOperatorFor(column, filteringOf(instance.props))),
          value,
          source: filterSource('menu'),
        } as never);
      finish(options?.close);
    },
    clear: (options) => {
      change(null);
      instance.dispatchFrom('pointer', { type: 'filter.remove', columnId });
      finish(options?.close);
    },
    close: () => chrome.close(),
  });
}

/** A row of the list: a choice, or a group (`leaves`: the choices under it). */
interface Node {
  readonly path: string;
  readonly label: string;
  readonly depth: number;
  readonly value: Json;
  readonly count?: number;
  readonly children: readonly Node[] | null;
  readonly leaves: readonly Node[];
}

function nodesOf(items: readonly DataGridFilterItem[], query: string, depth: number, path: string): Node[] {
  const out: Node[] = [];
  items.forEach((item, i) => {
    const at = `${path}${i}`;
    const hit = query === '' || item.label.toLowerCase().includes(query);
    if (!item.children) {
      if (!hit) return;
      const node: Node = { path: at, label: item.label, depth, value: item.value ?? null, children: null, leaves: [] };
      out.push({ ...node, leaves: [node] });
      return;
    }
    // A group whose own label matches keeps every choice.
    const children = nodesOf(item.children, hit ? '' : query, depth + 1, `${at}-`);
    if (children.length) out.push({ path: at, label: item.label, depth, value: null, children, leaves: children.flatMap((c) => c.leaves) });
  });
  return out;
}

type FacetApi = { getFacet(columnId: ColumnId, options?: FacetOptions): ColumnFacet | undefined };

function Choices({ instance, column }: { instance: DataGridInstance<unknown>; column: CompiledColumn<unknown> }) {
  const { chrome, engine } = instance;
  const text = instance.interaction.text;
  const columnId = column.columnId;
  const settings = filteringOf(instance.props);
  const filter = (column.def as DataGridColumn<unknown>).filter;
  const items = filter?.items;
  const multiple = filter?.multiple !== false;
  const tree = filter?.mode === 'tree' && items !== undefined;
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();

  // Without `items` the choices are the column's distinct values, as in the checklist.
  const pageSize = settings?.checklistInfiniteScroll === false ? 0x7fffffff : Math.max(1, Math.floor(settings?.checklistPageSize ?? DEFAULT_CHECKLIST_PAGE_SIZE));
  const [limit, setLimit] = useState(pageSize);
  const remote = !items && isRemoteFacet(engine as never);
  const remoteFacet = useRemoteFacet(engine as never, column, remote, search, limit);
  const local = useMemo(
    () => (items || remote ? undefined : (engine as unknown as { filter?: FacetApi }).filter?.getFacet(columnId, search ? { search, limit } : { limit })),
    [items, remote, engine, columnId, search, limit],
  );
  const facet = remote ? remoteFacet.facet : local;
  const unavailable = !items && facet?.status === 'unavailable';
  const nodes = useMemo((): readonly Node[] => {
    if (items) return nodesOf(items, query, 0, '');
    return (facet?.values ?? []).map((v): Node => {
      const node: Node = { path: v.key, label: v.blank ? text('blank') : v.label, depth: 0, value: v.value, count: v.count, children: null, leaves: [] };
      return { ...node, leaves: [node] };
    });
  }, [items, query, facet, text]);

  const [draft, setDraft] = useState<ReadonlyMap<string, Json>>(() => {
    const [condition] = appliedOf(instance, columnId);
    if (!condition || (condition.operator !== 'in' && condition.operator !== 'equal')) return new Map();
    const values = Array.isArray(condition.value) ? condition.value : [condition.value ?? null];
    return new Map(values.map((v) => [keyOf(v), v]));
  });
  const leaves = useMemo(() => nodes.flatMap((n) => n.leaves), [nodes]);
  const checkedOf = (list: readonly Node[]): boolean | 'mixed' => {
    let n = 0;
    for (const leaf of list) if (draft.has(keyOf(leaf.value))) n++;
    return n === 0 ? false : n === list.length ? true : 'mixed';
  };
  const toggle = (node: Node): void => {
    if (!multiple) {
      // A group has no choice of its own.
      if (!node.children) setDraft(new Map([[keyOf(node.value), node.value]]));
      return;
    }
    toggleAll(node.leaves);
  };
  const toggleAll = (list: readonly Node[]): void => {
    const next = new Map(draft);
    const on = checkedOf(list) !== true;
    for (const leaf of list) {
      if (on) next.set(keyOf(leaf.value), leaf.value);
      else next.delete(keyOf(leaf.value));
    }
    setDraft(next);
  };
  const apply = (): void => {
    if (draft.size === 0) instance.dispatchFrom('pointer', { type: 'filter.remove', columnId });
    else instance.dispatchFrom('pointer', { type: 'filter.byColumn', columnId, operator: 'in', value: [...draft.values()], source: filterSource('checklist') } as never);
    chrome.close();
  };
  const clear = (): void => {
    instance.dispatchFrom('pointer', { type: 'filter.remove', columnId });
    chrome.close();
  };
  const all = checkedOf(leaves);
  return (
    <>
      {unavailable ? (
        <p className="salmon-data-grid-filter-menu__empty salmon-data-grid-filter-menu__unavailable">{text('filterValuesUnavailable')}</p>
      ) : (
        <>
          {(filter?.search ?? !items) ? (
            <input
              className="salmon-data-grid-input salmon-data-grid-filter-menu__search"
              type="search"
              aria-label={text('searchValues')}
              placeholder={text('search')}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setLimit(pageSize);
              }}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
                e.preventDefault();
                apply();
              }}
            />
          ) : null}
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
              {multiple && leaves.length > 0 ? (
                <label className="salmon-data-grid-filter-menu__all">
                  <input
                    type="checkbox"
                    className="salmon-data-grid-check"
                    checked={all === true}
                    ref={(el) => {
                      if (el) el.indeterminate = all === 'mixed';
                    }}
                    onChange={() => toggleAll(leaves)}
                  />
                  {text('selectAll')}
                </label>
              ) : null}
              <ChoiceList
                nodes={nodes}
                tree={tree}
                multiple={multiple}
                expandAll={query !== ''}
                rtl={instance.rtl}
                label={text('filterMenuLabel', { column: column.headerText })}
                emptyLabel={text('noMatches')}
                checkedOf={checkedOf}
                onToggle={toggle}
                onEnd={facet?.truncated && !(remote && remoteFacet.loading) ? () => setLimit(facet.values.length + pageSize) : undefined}
              />
            </>
          )}
        </>
      )}
      <div className="salmon-data-grid-dialog__actions">
        {unavailable ? null : (
          <button type="button" className="salmon-data-grid-button salmon-data-grid-button--primary" onClick={apply}>
            {text('ok')}
          </button>
        )}
        <button type="button" className="salmon-data-grid-button" onClick={clear}>
          {text('clear')}
        </button>
      </div>
    </>
  );
}

/**
 * The choices: `role="listbox"`, or `role="tree"` in tree mode, with one tab
 * stop and `aria-activedescendant`. Space toggles the active row; in a tree
 * → and ← open and close a group or move to its first choice or parent.
 */
function ChoiceList(props: {
  nodes: readonly Node[];
  tree: boolean;
  multiple: boolean;
  /** While searching every remaining group is open. */
  expandAll: boolean;
  rtl: boolean;
  label: string;
  emptyLabel: string;
  checkedOf: (leaves: readonly Node[]) => boolean | 'mixed';
  onToggle: (node: Node) => void;
  onEnd: (() => void) | undefined;
}) {
  const { nodes, tree, multiple, expandAll } = props;
  const id = useId();
  const listRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(nodes.filter((n) => n.children && props.checkedOf(n.leaves) !== false).map((n) => n.path)));
  const [active, setActive] = useState('');
  const isOpen = (n: Node): boolean => !tree || expandAll || open.has(n.path);
  const rows: { node: Node; parent: Node | null; index: number; size: number }[] = [];
  const walk = (list: readonly Node[], parent: Node | null): void =>
    list.forEach((node, index) => {
      rows.push({ node, parent, index, size: list.length });
      if (node.children && isOpen(node)) walk(node.children, node);
    });
  walk(nodes, null);
  // Headings of the plain list are not choices.
  const stops = tree ? rows : rows.filter((r) => !r.node.children);
  const at = Math.max(0, stops.findIndex((r) => r.node.path === active));
  const current = stops[at]?.node;
  const idOf = (n: Node): string => `${id}-${n.path}`;
  const setExpanded = (n: Node, expanded: boolean): void => {
    const next = new Set(open);
    if (expanded) next.add(n.path);
    else next.delete(n.path);
    setOpen(next);
  };
  const move = (index: number): void => {
    const node = stops[Math.min(stops.length - 1, Math.max(0, index))]?.node;
    if (!node) return;
    setActive(node.path);
    listRef.current?.ownerDocument.getElementById(idOf(node))?.scrollIntoView({ block: 'nearest' });
  };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    if (!current) return;
    const forward = props.rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = props.rtl ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === 'ArrowDown') move(at + 1);
    else if (event.key === 'ArrowUp') move(at - 1);
    else if (event.key === 'Home') move(0);
    else if (event.key === 'End') move(stops.length - 1);
    else if (event.key === ' ') props.onToggle(current);
    else if (tree && event.key === forward && current.children) {
      if (isOpen(current)) move(at + 1);
      else setExpanded(current, true);
    } else if (tree && event.key === back) {
      if (current.children && isOpen(current) && !expandAll) setExpanded(current, false);
      else {
        const parent = stops[at]?.parent;
        if (parent) move(stops.findIndex((r) => r.node === parent));
      }
    } else return;
    event.preventDefault();
  };
  return (
    <div
      ref={listRef}
      className="salmon-data-grid-facet-list salmon-data-grid-filter-items"
      role={tree ? 'tree' : 'listbox'}
      aria-multiselectable={multiple || undefined}
      aria-label={props.label}
      aria-activedescendant={current ? idOf(current) : undefined}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onScroll={(e) => {
        const el = e.currentTarget;
        if (props.onEnd && el.scrollTop + el.clientHeight * 2 >= el.scrollHeight) props.onEnd();
      }}
    >
      {rows.length === 0 ? (
        <div className="salmon-data-grid-facet-list__empty" role="presentation">
          {props.emptyLabel}
        </div>
      ) : null}
      {rows.map(({ node, index, size }) => {
        const indent = node.depth ? { paddingInlineStart: `calc(var(--salmon-space-2) + ${node.depth} * 20px)` } : undefined;
        if (!tree && node.children)
          return (
            <div key={node.path} role="presentation" className="salmon-data-grid-filter-items__heading" style={indent}>
              {node.label}
            </div>
          );
        const checked = props.checkedOf(node.leaves);
        const box = multiple || !node.children;
        return (
          <div
            key={node.path}
            id={idOf(node)}
            role={tree ? 'treeitem' : 'option'}
            aria-level={tree ? node.depth + 1 : undefined}
            aria-posinset={tree ? index + 1 : undefined}
            aria-setsize={tree ? size : undefined}
            aria-expanded={tree && node.children ? isOpen(node) : undefined}
            aria-checked={tree && box ? checked : undefined}
            aria-selected={tree ? undefined : checked === true}
            className="salmon-data-grid-facet-list__option"
            data-active={node === current ? '' : undefined}
            style={indent}
            onClick={() => {
              setActive(node.path);
              if (box) props.onToggle(node);
              else setExpanded(node, !isOpen(node));
            }}
          >
            {tree ? (
              node.children ? (
                <span
                  className="salmon-data-grid-detail-toggle"
                  aria-hidden="true"
                  data-expanded={isOpen(node) ? '' : undefined}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActive(node.path);
                    setExpanded(node, !isOpen(node));
                  }}
                />
              ) : (
                <span className="salmon-data-grid-filter-items__spacer" aria-hidden="true" />
              )
            ) : null}
            {box ? (
              <span
                className="salmon-data-grid-checkbox salmon-data-grid-select-checkbox"
                aria-hidden="true"
                data-radio={multiple ? undefined : ''}
                data-checked={checked === true ? '' : undefined}
                data-indeterminate={checked === 'mixed' ? '' : undefined}
              />
            ) : null}
            <span className="salmon-data-grid-facet-list__label">{node.label}</span>
            {node.count === undefined ? null : <span className="salmon-data-grid-facet-list__count">{node.count}</span>}
          </div>
        );
      })}
    </div>
  );
}
