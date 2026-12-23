'use client';

// The columns of the Cascader popup (a lazy chunk) and of CascaderPanel: one
// `role="tree"`, a `role="group"` per column, rows driven by
// `aria-activedescendant`, and the keyboard of both.

import { use, memo, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type HTMLAttributes, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent as ReactMouseEvent, type ReactNode, type Ref, type RefObject, type UIEvent } from 'react';
import { preventFocusLoss, Spinner } from '../dropdown/core.js';
import { listScroll } from '../dropdown/list-scroll.js';
import type { DropdownIcons } from '../dropdown/types.js';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { pressSource } from '@salmonui/core/internal/press';
import { createTypeahead, isTypeaheadKey, typeahead as typeaheadMatch } from '@salmonui/core/internal/typeahead';
import type { CascaderProps } from './types.js';
import { childNodes, columnsOf, type CascaderColumn, type CascaderEntry, type CascaderModel } from './use-cascader.js';

const HOVER_DELAY = 150;

export const cascaderClass = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

interface RowActions {
  click(key: string, event: ReactMouseEvent<HTMLElement>): void;
  doubleClick(key: string, event: ReactMouseEvent<HTMLElement>): void;
  hover(key: string): void;
  leave(): void;
}

interface RowProps {
  readonly actions: RowActions;
  readonly model: CascaderModel<unknown>;
  readonly entry: CascaderEntry<unknown>;
  readonly node: number;
  readonly label: string;
  readonly level: number;
  readonly setsize: number;
  readonly posinset: number;
  readonly parent: boolean;
  readonly expanded: boolean;
  readonly selected: boolean;
  readonly checked: boolean | 'mixed';
  readonly active: boolean;
  readonly disabled: boolean;
  readonly loading: boolean;
  readonly failed: boolean;
  readonly renderItem: unknown;
  readonly renderExpandIcon: unknown;
  readonly itemClass: string | undefined;
}

// Re-rendered when what it shows changes; `model` only feeds the templates and actions.
const Row = /* @__PURE__ */ memo(
  function Row({ actions, model, entry, node, label, level, setsize, posinset, parent, expanded, selected, checked, active, disabled, loading, failed, itemClass }: RowProps): ReactNode {
    const { props, text, listId, multiple, store } = model;
    const { item, key } = entry;
    const id = `${listId}-${node}`;
    const icon = props.getItemIcon?.(item);
    const retry = (): void => store.load(node);
    const statusId = failed || loading ? `${id}-s` : undefined;
    return (
      <div
        id={id}
        role="treeitem"
        aria-labelledby={`${id}-l`}
        aria-describedby={statusId}
        aria-level={level}
        aria-setsize={setsize}
        aria-posinset={posinset}
        aria-expanded={parent ? expanded : undefined}
        aria-owns={expanded ? `${listId}-g${node}` : undefined}
        aria-selected={multiple ? undefined : selected}
        aria-checked={multiple ? checked : undefined}
        aria-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        className={cascaderClass('salmon-cascader-item salmon-dropdown-option', itemClass)}
        style={(model.props as { styles?: { item?: CSSProperties } }).styles?.item}
        data-active={active ? '' : undefined}
        data-selected={selected || checked === true ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        data-expanded={expanded ? '' : undefined}
        onClick={(event) => actions.click(key, event)}
        onDoubleClick={(event) => actions.doubleClick(key, event)}
        onPointerMove={disabled ? undefined : (event) => event.pointerType !== 'touch' && actions.hover(key)}
        onPointerLeave={actions.leave}
      >
        {multiple ? <span className="salmon-dropdown-checkbox" data-state={checked === 'mixed' ? 'mixed' : checked ? 'checked' : 'unchecked'} data-part="checkbox" aria-hidden="true" /> : null}
        {icon != null && icon !== false ? (
          <span className="salmon-dropdown-option-icon" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <span className="salmon-dropdown-option-label" id={`${id}-l`}>
          {props.renderItem ? props.renderItem({ item, label, level, selected, checked, expanded, active, disabled }) : label}
        </span>
        {loading && props.renderLoading ? (
          <span className="salmon-cascader-status" id={statusId}>
            {props.renderLoading({ item })}
          </span>
        ) : null}
        {failed ? (
          <span className="salmon-cascader-status" id={statusId} data-error="">
            {props.renderError ? (
              props.renderError({ error: store.loadError(node), item, retry })
            ) : (
              <>
                {text.loadError}{' '}
                <button type="button" className="salmon-dropdown-retry" tabIndex={-1} data-part="retry" onPointerDown={preventFocusLoss}>
                  {text.retry}
                </button>
              </>
            )}
          </span>
        ) : null}
        {loading && !props.renderLoading ? (
          <span className="salmon-cascader-expand" id={statusId} role="img" aria-label={text.loadingChildren}>
            <Spinner icon={(model.props as { icons?: DropdownIcons }).icons?.loading} />
          </span>
        ) : parent ? (
          <span className="salmon-cascader-expand" aria-hidden="true" data-arrow={props.renderExpandIcon ? undefined : ''}>
            {props.renderExpandIcon?.({ item, expanded })}
          </span>
        ) : (
          <span className="salmon-cascader-expand" aria-hidden="true" />
        )}
      </div>
    );
  },
  (a, b) =>
    a.entry === b.entry &&
    a.node === b.node &&
    a.label === b.label &&
    a.setsize === b.setsize &&
    a.posinset === b.posinset &&
    a.parent === b.parent &&
    a.expanded === b.expanded &&
    a.selected === b.selected &&
    a.checked === b.checked &&
    a.active === b.active &&
    a.disabled === b.disabled &&
    a.loading === b.loading &&
    a.failed === b.failed &&
    a.renderItem === b.renderItem &&
    a.renderExpandIcon === b.renderExpandIcon &&
    a.itemClass === b.itemClass &&
    a.model.multiple === b.model.multiple &&
    a.model.text === b.model.text,
);

/** Scrolls `container` (only it, never the page) just enough to show `el`. */
function scrollWithin(container: HTMLElement, el: HTMLElement, axis: 'x' | 'y'): void {
  const c = container.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  if (axis === 'y') {
    if (r.top < c.top) container.scrollTop += r.top - c.top;
    else if (r.bottom > c.bottom) container.scrollTop += r.bottom - c.bottom;
  } else if (r.left < c.left) container.scrollLeft += r.left - c.left;
  else if (r.right > c.right) container.scrollLeft += r.right - c.right;
}

export interface CascaderColumnsProps {
  readonly model: CascaderModel<unknown>;
  readonly rootProps: HTMLAttributes<HTMLDivElement> & { readonly [data: `data-${string}`]: string | undefined };
  readonly rootRef?: Ref<HTMLDivElement> | undefined;
  /** The tree element itself has DOM focus (CascaderPanel). */
  readonly ownsFocus?: boolean;
  readonly columnClass?: string | undefined;
  readonly itemClass?: string | undefined;
}

export function CascaderColumns({ model, rootProps, rootRef, ownsFocus, columnClass, itemClass }: CascaderColumnsProps): ReactNode {
  const { store, view, listId, multiple, text, props } = model;
  useSyncExternalStore(store.subscribe, store.getVersion, store.getVersion);
  const state = useSyncExternalStore(view.subscribe, view.getState, view.getState);
  const columns = columnsOf(store, state.chain);
  const own: RefObject<HTMLDivElement | null> = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(rootRef, own);

  const latest = useRef(model);
  useLayoutEffect(() => {
    latest.current = model;
  });
  const timer = useRef<{ key: string; id: ReturnType<typeof setTimeout> } | null>(null);
  const leave = (): void => {
    if (timer.current) clearTimeout(timer.current.id);
    timer.current = null;
  };
  useEffect(() => leave, []);
  // Created once; every handler reads the latest model.
  const [rowActions] = useState<RowActions>(() => ({
    click(key, event) {
      const m = latest.current;
      const node = m.store.nodeOf(key);
      const target = event.target as HTMLElement;
      const part = target.closest('[data-part]')?.getAttribute('data-part');
      if (node < 0) return;
      if (part === 'retry') {
        m.store.load(node);
        return;
      }
      // A control of a custom `renderError` does not choose the row.
      if (m.isDisabled(node) || target.closest('.salmon-cascader-status :is(button, a)')) return;
      leave();
      const source = pressSource(event);
      if (m.multiple && part === 'checkbox') {
        m.view.set({ active: key, enter: null, pending: null });
        m.toggle(node, source);
      } else m.press(node, source);
    },
    doubleClick(key, event) {
      const m = latest.current;
      const node = m.store.nodeOf(key);
      if (node < 0 || m.multiple || !m.props.changeOnSelect || m.readOnly || m.isDisabled(node) || !m.isParent(node)) return;
      if ((event.target as HTMLElement).closest('.salmon-cascader-status :is(button, a)')) return;
      m.close(pressSource(event), 'select');
    },
    hover(key) {
      const m = latest.current;
      m.view.set({ active: key, enter: null, pending: null });
      if (m.props.expandOn !== 'hover' || timer.current?.key === key) return;
      leave();
      // Resting on a row opens it; crossing rows on the way to the next column does not.
      timer.current = {
        key,
        id: setTimeout(() => {
          timer.current = null;
          const now = latest.current;
          const node = now.store.nodeOf(key);
          if (node < 0) return;
          const chain: string[] = [];
          for (let p = now.store.model.parent[node] as number; p >= 0; p = now.store.model.parent[p] as number) chain.unshift(now.store.model.ids[p] as string);
          if (now.isParent(node)) chain.push(key);
          now.view.set({ chain });
        }, HOVER_DELAY),
      };
    },
    leave,
  }));

  const columnsKey = columns.map((c) => (c.parent < 0 ? '' : (store.model.ids[c.parent] as string))).join('|');
  // A passive effect: the popup is in the top layer and placed by then.
  useEffect(() => {
    const root = own.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>(':scope > [role="group"]');
    els.forEach((column) => {
      const row = column.querySelector<HTMLElement>(':scope > [data-active]') ?? column.querySelector<HTMLElement>(':scope > [data-expanded]') ?? column.querySelector<HTMLElement>(':scope > [data-selected]');
      if (row) scrollWithin(column, row, 'y');
    });
    const last = els[els.length - 1];
    if (last) scrollWithin(root, last, 'x');
    const active = root.querySelector<HTMLElement>('[role="treeitem"][data-active]')?.parentElement;
    if (active && active !== last) scrollWithin(root, active, 'x');
  }, [state.reveal, columnsKey]);

  const maxBlockSize = `calc(${Math.max(1, props.maxVisibleItems ?? 8)} * var(--salmon-control-height-md, 32px))`;
  const empty = store.model.count === 0;
  const styles = (props as { styles?: { column?: CSSProperties } }).styles;
  const { onPopupScroll, onScrollToEnd } = props as Pick<CascaderProps, 'onPopupScroll' | 'onScrollToEnd'>;
  const [reported] = useState(() => new Map<string, { current: number }>());
  const scrollOf = (column: CascaderColumn): ((event: UIEvent<HTMLElement>) => void) | undefined => {
    if (!onPopupScroll && !onScrollToEnd) return undefined;
    const entry = column.parent < 0 ? undefined : (store.model.items[column.parent] as CascaderEntry<unknown>);
    return (event) => {
      const key = entry?.key ?? '';
      let last = reported.get(key);
      if (!last) reported.set(key, (last = { current: -1 }));
      listScroll(last, column.nodes.length, { onPopupScroll, onScrollToEnd: onScrollToEnd && (() => onScrollToEnd(entry?.path ?? [])) })?.(event);
    };
  };
  let activeId: string | undefined;
  const rendered = columns.map((column, level) => (
    <div
      key={column.parent < 0 ? 'root' : (store.model.ids[column.parent] as string)}
      id={`${listId}-g${column.parent < 0 ? 'root' : column.parent}`}
      role="group"
      className={cascaderClass('salmon-cascader-column salmon-dropdown-list', columnClass)}
      style={{ maxBlockSize, ...styles?.column }}
      onScroll={scrollOf(column)}
    >
      {column.nodes.map((node, i) => {
        const entry = store.model.items[node] as CascaderEntry<unknown>;
        const parent = model.isParent(node);
        const check = multiple ? store.checkState(node) : 0;
        const status = store.loadStatus(node);
        const active = state.active === entry.key;
        if (active) activeId = `${listId}-${node}`;
        return (
          <Row
            key={entry.key}
            actions={rowActions}
            model={model}
            entry={entry}
            node={node}
            label={store.label(node)}
            level={level + 1}
            setsize={column.nodes.length}
            posinset={i + 1}
            parent={parent}
            expanded={parent && columns[level + 1]?.parent === node}
            selected={!multiple && model.selected.has(entry.key)}
            checked={check === 2 ? 'mixed' : check === 1}
            active={active}
            disabled={model.isDisabled(node)}
            loading={status === 'loading'}
            failed={status === 'error'}
            renderItem={props.renderItem}
            renderExpandIcon={props.renderExpandIcon}
            itemClass={itemClass}
          />
        );
      })}
    </div>
  ));
  return (
    <div
      {...rootProps}
      ref={setRef}
      id={listId}
      role="tree"
      aria-multiselectable={multiple ? true : undefined}
      aria-busy={store.isBusy() || undefined}
      aria-activedescendant={ownsFocus ? activeId : undefined}
    >
      {empty ? (
        // The tree of a panel may only hold items; the popup shows its empty text outside the tree.
        ownsFocus ? (
          <div role="treeitem" aria-disabled="true" aria-selected="false" className="salmon-dropdown-empty">
            {props.renderEmpty ? props.renderEmpty({ reason: 'noData' }) : (use(ConfigContext)?.renderEmpty?.('Cascader') ?? text.noData)}
          </div>
        ) : null
      ) : (
        rendered
      )}
    </div>
  );
}

/** The enabled row a page (`maxVisibleItems` rows) below or above `at`; the last or first one near the ends, -1 when no row is enabled. */
export function pageRow(count: number, at: number, step: 1 | -1, page = 8, enabled: (row: number) => boolean): number {
  const goal = Math.min(count - 1, Math.max(0, Math.max(at, 0) + step * Math.max(1, page)));
  // From the goal back towards `at`, then past the goal.
  for (let q = goal; q >= 0 && q < count && q !== at; q -= step) if (enabled(q)) return q;
  for (let q = goal; q >= 0 && q < count; q += step) if (enabled(q)) return q;
  return at;
}

/**
 * Keyboard of the columns. Returns true when the key was handled. `inSearch`:
 * the key came from the (empty) search field.
 */
export function onColumnsKey(model: CascaderModel<unknown>, event: ReactKeyboardEvent<HTMLElement>, rtl: boolean, inSearch: boolean): boolean {
  const { store, view, multiple } = model;
  const { active } = view.getState();
  const node = active === null ? -1 : store.nodeOf(active);
  const parent = node < 0 ? -1 : (store.model.parent[node] as number);
  const siblings = childNodes(store, parent);
  const at = siblings.indexOf(node);
  const enabled = (q: number): boolean => !model.isDisabled(siblings[q] as number);
  const find = (from: number, step: 1 | -1): number => {
    for (let q = from; q >= 0 && q < siblings.length; q += step) if (enabled(q)) return q;
    return -1;
  };
  const go = (q: number): void => {
    if (q >= 0) model.move(siblings[q] as number);
  };
  let key = event.key;
  if (rtl && key === 'ArrowLeft') key = 'ArrowRight';
  else if (rtl && key === 'ArrowRight') key = 'ArrowLeft';
  switch (key) {
    case 'ArrowDown':
      if (!event.altKey) go(at < 0 ? find(0, 1) : find(at + 1, 1));
      return true;
    case 'ArrowUp':
      go(at < 0 ? find(0, 1) : find(at - 1, -1));
      return true;
    case 'Home':
      go(find(0, 1));
      return true;
    case 'End':
      go(find(siblings.length - 1, -1));
      return true;
    case 'PageDown':
    case 'PageUp':
      go(pageRow(siblings.length, at, key === 'PageDown' ? 1 : -1, model.props.maxVisibleItems, enabled));
      return true;
    case 'ArrowRight':
      if (node >= 0 && model.isParent(node)) model.expand(node, true);
      return true;
    case 'ArrowLeft':
      if (parent >= 0) model.move(parent);
      else if (node >= 0) model.move(node);
      return true;
    case 'Enter':
      if (node >= 0) model.press(node, 'keyboard');
      return true;
    case ' ': {
      const t = model.typeahead.current;
      if (t?.text && event.timeStamp - t.at <= 500) {
        go(typeaheadMatch(t, ' ', event.timeStamp, siblings.length, Math.max(at, 0), (k) => store.label(siblings[k] as number), enabled));
        return true;
      }
      if (node >= 0) {
        if (multiple) model.toggle(node, 'keyboard');
        else model.press(node, 'keyboard');
      }
      return true;
    }
  }
  if (!inSearch && isTypeaheadKey(event)) {
    go(typeaheadMatch((model.typeahead.current ??= createTypeahead()), event.key, event.timeStamp, siblings.length, Math.max(at, 0), (k) => store.label(siblings[k] as number), enabled));
    return true;
  }
  return false;
}
