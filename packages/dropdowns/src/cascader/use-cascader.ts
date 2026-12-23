'use client';

// State and actions shared by the Cascader popup and CascaderPanel. The items
// are wrapped in one node per path (the same item value can appear under
// different parents), and the nodes live in the internal tree store: loading,
// tri-state checks and the disabled cascade are the store's. The open columns
// and the active row are a small store of their own, so moving between rows
// re-renders the columns only.

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { createTreeStore, DISABLED, HAS_CHILDREN, UNKNOWN, type TreeStore } from '@salmonui/core/internal/tree-store';
import { DEV, warnOnce } from '@salmonui/core/internal/dev';
import { useLocaleText } from '@salmonui/core/internal/locale';
import type { TypeaheadState } from '@salmonui/core/internal/typeahead';
import type { DropdownEventSource, DropdownOpenChangeReason, DropdownValueChangeReason } from '../dropdown/types.js';
import { checkedByStrategy } from '../internal/checked-strategy.js';
import { CASCADER_DEFAULT_LOCALE_TEXT, type CascaderLocaleText } from './locale.js';
import type { CascaderDataProps, CascaderMultipleValueProps, CascaderPath, CascaderSingleValueProps, CascaderValueChangeEvent } from './types.js';

/** One item at one path (internal). */
export interface CascaderEntry<Item> {
  readonly item: Item;
  readonly path: CascaderPath;
  /** The path as a string: the node id in the tree store. */
  readonly key: string;
  readonly children: readonly CascaderEntry<Item>[] | undefined;
}

export type CascaderModelProps<Item> = CascaderDataProps<Item> & (CascaderSingleValueProps<Item> | CascaderMultipleValueProps<Item>);

export interface CascaderViewState {
  /** Keys of the open parents, one per column after the first. */
  readonly chain: readonly string[];
  readonly active: string | null;
  /** A parent the keyboard is entering while its children load. */
  readonly enter: string | null;
  /** The path being revealed while levels of it load. */
  readonly pending: CascaderPath | null;
  /** Changes when the active row should scroll into view. */
  readonly reveal: number;
}

export interface CascaderViewStore {
  getState(): CascaderViewState;
  subscribe(listener: () => void): () => void;
  set(patch: Partial<CascaderViewState>): void;
}

const sameList = (a: readonly unknown[], b: readonly unknown[]): boolean => a.length === b.length && a.every((v, i) => v === b[i]);

function createViewStore(initial: CascaderViewState): CascaderViewStore {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    getState: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    set(patch) {
      const next = { ...state, ...patch };
      if (sameList(next.chain, state.chain)) next.chain = state.chain;
      if (next.chain === state.chain && next.active === state.active && next.enter === state.enter && next.pending === state.pending && next.reveal === state.reveal) return;
      state = next;
      for (const l of [...listeners]) l();
    },
  };
}

const EMPTY: readonly CascaderPath[] = Object.freeze([]);
export const pathKey = (path: CascaderPath): string => JSON.stringify(path);

type AnyItem = Record<string, unknown>;
const isObject = (item: unknown): item is AnyItem => typeof item === 'object' && item !== null;
const defaultValue_ = (item: unknown): string | number => (isObject(item) ? ((item.value ?? item.id) as string | number) : (item as string | number));
const defaultLabel = (item: unknown): string => (isObject(item) ? String(item.label ?? item.text ?? item.value ?? item.id ?? '') : String(item));
const defaultChildren = (item: unknown): readonly unknown[] | undefined => (isObject(item) && Array.isArray(item.children) ? (item.children as readonly unknown[]) : undefined);
const defaultDisabled = (item: unknown): boolean => isObject(item) && item.disabled === true;

function wrap<Item>(items: readonly Item[], parent: CascaderPath, props: CascaderDataProps<Item>): CascaderEntry<Item>[] {
  const valueOf = (props.getItemValue ?? defaultValue_) as (item: Item) => string | number;
  const childrenOf = (props.getChildren ?? defaultChildren) as (item: Item) => readonly Item[] | null | undefined;
  return items.map((item) => {
    const path = Object.freeze([...parent, valueOf(item)]);
    const children = childrenOf(item);
    return { item, path, key: pathKey(path), children: children ? wrap(children, path, props) : undefined };
  });
}

function toPaths(value: CascaderPath | readonly CascaderPath[] | null | undefined, multiple: boolean): readonly CascaderPath[] {
  if (value == null || value.length === 0) return EMPTY;
  return multiple ? (value as readonly CascaderPath[]) : [value as CascaderPath];
}

/** Child nodes of `node` in the store's pre-order model (`-1`: the first column). */
export function childNodes<Item>(store: TreeStore<CascaderEntry<Item>>, node: number): number[] {
  const { count, size } = store.model;
  const out: number[] = [];
  const end = node < 0 ? count : node + (size[node] as number);
  for (let i = node + 1; i < end; i += size[i] as number) out.push(i);
  return out;
}

export interface CascaderColumn {
  /** The parent node, or -1 for the first column. */
  readonly parent: number;
  readonly nodes: readonly number[];
}

/** The columns `chain` opens. */
export function columnsOf<Item>(store: TreeStore<CascaderEntry<Item>>, chain: readonly string[]): CascaderColumn[] {
  const out: CascaderColumn[] = [{ parent: -1, nodes: childNodes(store, -1) }];
  for (const key of chain) {
    const node = store.nodeOf(key);
    if (node < 0 || !(store.model.childCount[node] as number)) break;
    out.push({ parent: node, nodes: childNodes(store, node) });
  }
  return out;
}

function ancestorKeys<Item>(store: TreeStore<CascaderEntry<Item>>, node: number): string[] {
  const out: string[] = [];
  for (let p = store.model.parent[node] as number; p >= 0; p = store.model.parent[p] as number) out.unshift(store.model.ids[p] as string);
  return out;
}

const isOff = <Item>(store: TreeStore<CascaderEntry<Item>>, node: number): boolean => ((store.model.flags[node] as number) & DISABLED) !== 0;
const firstEnabled = <Item>(store: TreeStore<CascaderEntry<Item>>, nodes: readonly number[]): string | null => {
  const n = nodes.find((x) => !isOff(store, x));
  return n === undefined ? null : (store.model.ids[n] as string);
};

/** The columns and the active row that show `path` (as far as it is loaded). */
function revealState<Item>(store: TreeStore<CascaderEntry<Item>>, path: CascaderPath | undefined): { chain: string[]; active: string | null; enter: null; pending: CascaderPath | null } {
  let node = -1;
  let depth = 0;
  for (let i = 1; path && i <= path.length; i++) {
    const n = store.nodeOf(pathKey(path.slice(0, i)));
    if (n < 0) break;
    node = n;
    depth = i;
  }
  if (node < 0 || !path) return { chain: [], active: firstEnabled(store, childNodes(store, -1)), enter: null, pending: null };
  const flags = store.model.flags[node] as number;
  const chain = ancestorKeys(store, node);
  if (flags & HAS_CHILDREN && !(flags & DISABLED)) chain.push(store.model.ids[node] as string);
  const waiting = depth < path.length && (flags & UNKNOWN) !== 0 && store.loadStatus(node) !== 'error';
  return { chain, active: store.model.ids[node] as string, enter: null, pending: waiting ? path : null };
}

/** What the columns, the popup and the keyboard read and drive (internal). */
export interface CascaderModel<Item> {
  readonly props: CascaderModelProps<Item>;
  readonly text: CascaderLocaleText;
  readonly store: TreeStore<CascaderEntry<Item>>;
  readonly view: CascaderViewStore;
  readonly listId: string;
  readonly multiple: boolean;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly values: readonly CascaderPath[];
  /** Keys of the selected paths. */
  readonly selected: ReadonlySet<string>;
  readonly initial: readonly CascaderPath[];
  readonly typeahead: { current: TypeaheadState | null };
  /** Set by the popup: announces that `maxSelected` stopped a check. */
  readonly onLimit: { current: ((max: number) => void) | null };
  isDisabled(node: number): boolean;
  isParent(node: number): boolean;
  itemsOf(path: CascaderPath): Item[];
  labelsOf(path: CascaderPath): string[];
  /** Moves the active row; columns below it close. */
  move(node: number): void;
  /** Opens the column of a parent (loading it when needed); `enter` moves into it. */
  expand(node: number, enter: boolean): void;
  /** A click on a row or Enter: open, choose or check. */
  press(node: number, source: DropdownEventSource): void;
  /** Single: commits the path of `node`. */
  choose(node: number, source: DropdownEventSource): void;
  /** Multiple: toggles the check of `node`. */
  toggle(node: number, source: DropdownEventSource): void;
  /** Multiple: whether the chip of `path` can be removed (a disabled item keeps its check). */
  canRemove(path: CascaderPath): boolean;
  /** Multiple: takes `path` out of the value. */
  remove(path: CascaderPath, source: DropdownEventSource): void;
  clear(source: DropdownEventSource): void;
  reset(): void;
  /** Shows the first value, or the first row. */
  revealValue(): void;
  /** Gives the focused panel an active row. */
  focusDefault(): void;
  /** Closes the columns and forgets the active row. */
  collapse(): void;
  close(source: DropdownEventSource, reason: DropdownOpenChangeReason): void;
}

export interface UseCascaderOptions {
  readonly listId: string;
  /** The columns are showing: lazy levels load. */
  readonly shown: boolean;
  readonly close: (source: DropdownEventSource, reason: DropdownOpenChangeReason) => void;
}

export function useCascader<Item>(props: CascaderModelProps<Item>, { listId, shown, close }: UseCascaderOptions): CascaderModel<Item> {
  const { data, multiple: multipleProp, value: valueProp, defaultValue, onValueChange, checkPropagation = 'cascade', localeText: ownText } = props;
  const multiple = multipleProp === true;
  const disabled = props.disabled === true;
  const readOnly = props.readOnly === true;
  const localeText = useLocaleText('cascader', ownText);
  const text = useMemo<CascaderLocaleText>(() => (localeText ? { ...CASCADER_DEFAULT_LOCALE_TEXT, ...localeText } : CASCADER_DEFAULT_LOCALE_TEXT), [localeText]);

  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });

  // Accessor identities are read again when `data` changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const roots = useMemo(() => wrap(data, [], props), [data]);
  const loadable = props.loadChildren !== undefined;
  const loader = loadable
    ? (entry: CascaderEntry<Item>, { signal }: { readonly signal: AbortSignal }): Promise<CascaderEntry<Item>[]> =>
        (latest.current.loadChildren as NonNullable<CascaderDataProps<Item>['loadChildren']>)(entry.item, { signal, path: entry.path }).then((items) => wrap(items, entry.path, latest.current))
    : undefined;
  const storeOptions = {
    data: roots,
    getItemId: (e: CascaderEntry<Item>) => e.key,
    getItemLabel: (e: CascaderEntry<Item>) => ((props.getItemLabel ?? defaultLabel) as (item: Item) => string)(e.item),
    getChildren: (e: CascaderEntry<Item>) => e.children,
    hasChildren: (e: CascaderEntry<Item>) => props.hasChildren?.(e.item) === true,
    isItemDisabled: (e: CascaderEntry<Item>) => ((props.isItemDisabled ?? defaultDisabled) as (item: Item) => boolean)(e.item),
    checkPropagation,
    loadChildren: loader,
  };

  const [initial] = useState(() => toPaths(defaultValue, multiple));
  const controlled = useMemo(() => (valueProp === undefined ? undefined : toPaths(valueProp, multiple)), [valueProp, multiple]);
  const [values, setValues] = useControllableState<readonly CascaderPath[], [CascaderValueChangeEvent<unknown>]>(
    controlled,
    initial,
    onValueChange
      ? (next, event) => {
          (onValueChange as (value: unknown, event: unknown) => void)(multiple ? next : (next[0] ?? null), event);
        }
      : undefined,
    'Cascader value',
  );

  const [store] = useState(() => {
    const s = createTreeStore<CascaderEntry<Item>>({ ...storeOptions, onLoadError: (error, entry) => latest.current.onLoadError?.(error, entry.item) });
    if (multiple) s.setCheckedIds((controlled ?? initial).map(pathKey));
    return s;
  });
  // The first columns follow the value, so the server renders a panel open at it.
  const [view] = useState(() => {
    const { chain, pending } = revealState(store, (controlled ?? initial)[0]);
    return createViewStore({ chain, pending, active: null, enter: null, reveal: 0 });
  });
  useLayoutEffect(() => {
    store.setOptions(storeOptions);
    // Accessor identities alone do not rebuild the model.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store, data, checkPropagation, loadable]);
  useSyncExternalStore(store.subscribe, store.getOrderVersion, store.getOrderVersion);
  const treeModel = store.model;
  useEffect(() => () => store.dispose(), [store]);
  useEffect(() => {
    if (!DEV) return;
    const dupe = treeModel.duplicates[0];
    if (dupe !== undefined) warnOnce(`cascader-duplicate:${String(dupe)}`, `Cascader: two sibling items have the path ${String(dupe)}; values must be unique among siblings.`);
  }, [treeModel]);

  // The value is the source of the checks, also after a load brought more nodes in.
  useLayoutEffect(() => {
    if (multiple) store.setCheckedIds(values.map(pathKey));
  }, [store, treeModel, values, multiple]);

  // While columns show: load open parents, finish a reveal, move into a parent that has loaded.
  useEffect(() => {
    if (!shown) return;
    const advance = (): void => {
      const { pending, active } = view.getState();
      if (pending) {
        const next = revealState(store, pending);
        // A panel without focus has no active row and gets none from a load.
        view.set({ ...next, active: active === null ? null : next.active });
      }
      for (const key of view.getState().chain) {
        const n = store.nodeOf(key);
        if (n >= 0 && (store.model.flags[n] as number) & UNKNOWN && store.loadStatus(n) === 'idle') store.load(n);
      }
      const { enter } = view.getState();
      if (enter === null) return;
      const n = store.nodeOf(enter);
      if (n >= 0 && (store.model.childCount[n] as number) > 0) view.set({ enter: null, active: firstEnabled(store, childNodes(store, n)) ?? enter, reveal: view.getState().reveal + 1 });
      else if (n < 0 || !((store.model.flags[n] as number) & UNKNOWN) || store.loadStatus(n) === 'error') view.set({ enter: null });
    };
    advance();
    const offStore = store.subscribe(advance);
    const offView = view.subscribe(advance);
    return () => {
      offStore();
      offView();
    };
  }, [shown, store, view]);

  // A single value changed from outside: the columns follow it.
  const emitted = useRef<string | null>(null);
  const first = !multiple && values[0] ? pathKey(values[0]) : '';
  const followed = useRef(first);
  useLayoutEffect(() => {
    if (followed.current === first) return;
    followed.current = first;
    if (shown && first && emitted.current !== first) view.set({ ...revealState(store, values[0]), active: view.getState().active === null ? null : first, reveal: view.getState().reveal + 1 });
  });

  const valuesRef = useRef(values);
  useLayoutEffect(() => {
    valuesRef.current = values;
  });
  const typeahead = useRef<TypeaheadState | null>(null);
  const onLimit = useRef<((max: number) => void) | null>(null);
  const selected = useMemo(() => new Set(values.map(pathKey)), [values]);

  const entryOf = (node: number): CascaderEntry<Item> => store.model.items[node] as CascaderEntry<Item>;
  const nodesOf = (path: CascaderPath): number[] => {
    const out: number[] = [];
    for (let i = 1; i <= path.length; i++) {
      const n = store.nodeOf(pathKey(path.slice(0, i)));
      if (n < 0) break;
      out.push(n);
    }
    return out;
  };
  const itemsOf = (path: CascaderPath): Item[] => nodesOf(path).map((n) => entryOf(n).item);
  const labelsOf = (path: CascaderPath): string[] => {
    const nodes = nodesOf(path);
    return path.map((v, i) => (nodes[i] === undefined ? String(v) : store.label(nodes[i] as number)));
  };

  const commit = (next: readonly CascaderPath[], reason: DropdownValueChangeReason, source: DropdownEventSource): void => {
    const frozen = Object.freeze(next.slice());
    const previous = values;
    if (multiple) {
      // The store already holds the new checks; a controlled value that vetoes (does not update) restores them.
      setTimeout(() => {
        if (valuesRef.current === previous) store.setCheckedIds(previous.map(pathKey));
      }, 0);
    } else emitted.current = frozen[0] ? pathKey(frozen[0]) : '';
    let cached: unknown;
    setValues(
      frozen,
      Object.freeze({
        source,
        reason,
        previousValue: previous,
        get items(): unknown {
          cached ??= Object.freeze(multiple ? frozen.map((p) => Object.freeze(itemsOf(p))) : frozen[0] ? itemsOf(frozen[0]) : []);
          return cached;
        },
      }),
    );
  };

  const isDisabled = (node: number): boolean => disabled || isOff(store, node);
  const isParent = (node: number): boolean => ((store.model.flags[node] as number) & HAS_CHILDREN) !== 0;

  const move = (node: number): void => {
    view.set({ chain: ancestorKeys(store, node), active: store.model.ids[node] as string, enter: null, pending: null, reveal: view.getState().reveal + 1 });
  };
  const expand = (node: number, enter: boolean): void => {
    if (isDisabled(node) || !isParent(node)) return;
    const key = store.model.ids[node] as string;
    // Expanding a node whose load failed again does not retry: that is the Retry button.
    const child = enter ? firstEnabled(store, childNodes(store, node)) : null;
    view.set({ chain: [...ancestorKeys(store, node), key], active: child ?? key, enter: enter && child === null ? key : null, pending: null, reveal: enter ? view.getState().reveal + 1 : view.getState().reveal });
  };
  const choose = (node: number, source: DropdownEventSource): void => {
    if (readOnly || isDisabled(node)) return;
    const { path, key } = entryOf(node);
    if (values[0] && pathKey(values[0]) === key) return;
    commit([path], 'select', source);
  };
  const check = (node: number, on: boolean, reason: DropdownValueChangeReason, source: DropdownEventSource): void => {
    if (readOnly || isDisabled(node)) return;
    const { path } = entryOf(node);
    store.setChecked(node, on);
    // Values that are not loaded stay, except those under the toggled node.
    const kept = values.filter((p) => store.nodeOf(pathKey(p)) < 0 && !(checkPropagation === 'cascade' && path.length <= p.length && path.every((v, i) => v === p[i])));
    const next = [...kept, ...checkedByStrategy(store, props.checkedStrategy ?? 'parent').map((key) => entryOf(store.nodeOf(key)).path)];
    const max = props.maxSelected;
    if (max !== undefined && next.length > max && next.length > values.length) {
      store.setCheckedIds(values.map(pathKey));
      onLimit.current?.(max);
      return;
    }
    commit(next, reason, source);
  };
  const toggle = (node: number, source: DropdownEventSource): void => {
    const on = store.checkState(node) !== 1;
    check(node, on, on ? 'select' : 'deselect', source);
  };
  const canRemove = (path: CascaderPath): boolean => {
    const node = store.nodeOf(pathKey(path));
    return !disabled && !readOnly && (node < 0 || !isDisabled(node));
  };

  return {
    props,
    text,
    store,
    view,
    listId,
    multiple,
    disabled,
    readOnly,
    values,
    selected,
    initial,
    typeahead,
    onLimit,
    isDisabled,
    isParent,
    itemsOf,
    labelsOf,
    move,
    expand,
    choose,
    toggle,
    canRemove,
    remove(path, source) {
      if (!canRemove(path)) return;
      const key = pathKey(path);
      const node = store.nodeOf(key);
      // A path that is not loaded has no check to take away.
      if (node < 0) commit(values.filter((p) => pathKey(p) !== key), 'remove', source);
      else check(node, false, 'remove', source);
    },
    press(node, source) {
      if (isDisabled(node)) return;
      const keyboard = source === 'keyboard';
      if (isParent(node)) {
        const commits = !multiple && props.changeOnSelect === true && !readOnly;
        if (commits) choose(node, source);
        expand(node, keyboard && !commits);
        return;
      }
      view.set({ chain: ancestorKeys(store, node), active: store.model.ids[node] as string, enter: null, pending: null });
      if (multiple) toggle(node, source);
      else {
        choose(node, source);
        close(source, 'select');
      }
    },
    clear(source) {
      if (!values.length || readOnly || disabled) return;
      if (multiple) store.uncheckAll();
      commit(EMPTY, 'clear', source);
    },
    reset() {
      if (controlled !== undefined || sameList(initial.map(pathKey), values.map(pathKey))) return;
      commit(initial, 'reset', 'api');
    },
    revealValue() {
      view.set({ ...revealState(store, values[0]), reveal: view.getState().reveal + 1 });
    },
    focusDefault() {
      if (view.getState().active !== null) return;
      const { active, chain } = revealState(store, values[0]);
      view.set({ active, chain: values[0] ? chain : view.getState().chain, reveal: view.getState().reveal + 1 });
    },
    collapse() {
      view.set({ chain: [], active: null, enter: null, pending: null });
    },
    close,
  };
}
