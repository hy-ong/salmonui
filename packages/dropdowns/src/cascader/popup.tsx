'use client';

// Cascader popup, a lazy chunk (Cascader.tsx `usePopupModule`): the shared
// dropdown popup shell (dropdown/overlay `Popup`) around the columns, or
// around the flat list of matching paths while searching, and the keyboard of
// the open popup.

import { use, useEffect, useLayoutEffect, useMemo, useRef, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent, type ReactNode, type RefObject } from 'react';
import { preventFocusLoss, type PopupContext } from '../dropdown/core.js';
import { Popup, useListScroll } from '../dropdown/overlay.js';
import type { DropdownEventSource } from '../dropdown/types.js';
import { foldText } from '../internal/collection/fold.js';
import { matchRanges } from '../internal/collection/search.js';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useLocale } from '@salmonui/core/internal/locale';
import { pressSource } from '@salmonui/core/internal/press';
import { cascaderClass, CascaderColumns, onColumnsKey, pageRow } from './columns.js';
import { pathNodes, searchPaths } from './search.js';
import type { CascaderProps } from './types.js';
import type { CascaderEntry, CascaderModel } from './use-cascader.js';

/** The result nodes while searching, else `null`; set by the popup, read by the keyboard. */
export type CascaderResults = { current: readonly number[] | null };

export interface CascaderPopupProps {
  readonly model: CascaderModel<unknown>;
  readonly props: CascaderProps<unknown>;
  readonly context: PopupContext;
  readonly anchorRef: RefObject<HTMLElement | null>;
  readonly treeRef: RefObject<HTMLDivElement | null>;
  readonly results: CascaderResults;
  readonly searchText: string;
  readonly onOutsidePress: () => void;
  /** Escape pressed outside the trigger or search field while the popup is the top layer. */
  readonly onEscape: () => void;
  readonly search?: ReactNode;
  readonly sheetTitle: string;
  readonly labelledBy?: string | undefined;
  readonly label?: string | undefined;
}

/** A click or Enter on a search result. */
function pick(model: CascaderModel<unknown>, node: number, source: DropdownEventSource): void {
  if (model.isDisabled(node)) return;
  if (model.multiple) model.toggle(node, source);
  else {
    model.choose(node, source);
    model.close(source, 'select');
  }
}

/** Label with `<mark>` around the matched ranges (`highlightMatches`). */
function highlight(label: string, ranges: readonly (readonly [number, number])[]): ReactNode {
  if (!ranges.length) return label;
  const out: ReactNode[] = [];
  let at = 0;
  for (const [start, end] of ranges) {
    if (start > at) out.push(label.slice(at, start));
    out.push(
      <mark key={start} className="salmon-dropdown__match">
        {label.slice(start, end)}
      </mark>,
    );
    at = end;
  }
  if (at < label.length) out.push(label.slice(at));
  return out;
}

export function CascaderPopup(popup: CascaderPopupProps): ReactNode {
  const { model, props: p, context, searchText, results, treeRef } = popup;
  const { store, view, text, listId, multiple } = model;
  const sheet = context.mode === 'sheet';
  useSyncExternalStore(store.subscribe, store.getVersion, store.getVersion);
  const state = useSyncExternalStore(view.subscribe, view.getState, view.getState);
  const tree = store.model;
  const operator = p.searchOperator;
  const allLevels = multiple || p.changeOnSelect === true;
  const maxResults = p.maxResults ?? 50;
  const found = useMemo(
    () => (searchText ? searchPaths(store, searchText, { operator: p.searchOperator, sort: p.searchSort, matchCase: p.matchCase, ignoreAccents: p.ignoreAccents, allLevels, maxResults }) : null),
    // A predicate or comparator is read again with the next search text (inline functions are common).
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [store, tree, searchText, typeof operator === 'function' ? '' : operator, p.matchCase, p.ignoreAccents, allLevels, maxResults],
  );
  useLayoutEffect(() => {
    results.current = found;
  });
  useLayoutEffect(
    () => () => {
      results.current = null;
    },
    [results],
  );

  // A new search: the enabled match labelled with the search text, else the first one, is active. Leaving the search returns to the columns of the value.
  const searched = useRef('');
  useLayoutEffect(() => {
    if (searched.current === searchText) return;
    searched.current = searchText;
    if (!searchText) {
      model.revealValue();
      return;
    }
    const fold = (label: string): string => foldText(label, p.ignoreAccents === true, p.matchCase);
    const needle = fold(searchText);
    const enabled = found?.filter((n) => !model.isDisabled(n)) ?? [];
    const target = enabled.find((n) => fold(store.label(n)) === needle) ?? enabled[0];
    view.set({ active: target === undefined ? null : (tree.ids[target] as string), enter: null, pending: null, reveal: view.getState().reveal + 1 });
    if (treeRef.current) treeRef.current.scrollTop = 0;
    // Only when the text changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  useEffect(() => {
    if (!found) return;
    const list = treeRef.current;
    const row = list?.querySelector<HTMLElement>('[data-active]');
    if (!list || !row) return;
    const c = list.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    if (r.top < c.top) list.scrollTop += r.top - c.top;
    else if (r.bottom > c.bottom) list.scrollTop += r.bottom - c.bottom;
  }, [found, state.reveal, treeRef]);

  // Announcements: the match count, and a check stopped by `maxSelected`. DOM writes, no render.
  const liveRef = useRef<HTMLDivElement | null>(null);
  const locale = useLocale(p.locale) ?? 'en-US';
  const count = found ? found.length : -1;
  useEffect(() => {
    const el = liveRef.current;
    if (!el || count < 0) return;
    const timer = setTimeout(() => {
      el.textContent = text.resultCount(count, new Intl.PluralRules(locale).select(count));
    }, 150);
    return () => clearTimeout(timer);
  }, [count, text, locale]);
  useEffect(() => {
    model.onLimit.current = (max) => {
      if (liveRef.current) liveRef.current.textContent = text.limitReached(max);
    };
  });

  const onResultsScroll = useListScroll(count, { onPopupScroll: p.onPopupScroll }, undefined);
  const separator = p.pathSeparator ?? ' / ';
  const named = typeof operator === 'function' ? 'contains' : (operator ?? 'contains');
  const maxBlockSize = `calc(${Math.max(1, p.maxVisibleItems ?? 8)} * var(--salmon-control-height-md, 32px))`;
  const name = { 'aria-labelledby': popup.labelledBy, 'aria-label': popup.labelledBy ? undefined : popup.label };
  const empty = found ? found.length === 0 : tree.count === 0;

  const result = (node: number, i: number): ReactNode => {
    const entry = tree.items[node] as CascaderEntry<unknown>;
    const disabled = model.isDisabled(node);
    const check = multiple ? store.checkState(node) : 0;
    const selected = !multiple && model.selected.has(entry.key);
    return (
      <div
        key={entry.key}
        id={`${listId}-${node}`}
        role="treeitem"
        aria-level={1}
        aria-setsize={found?.length}
        aria-posinset={i + 1}
        aria-selected={multiple ? undefined : selected}
        aria-checked={multiple ? (check === 2 ? 'mixed' : check === 1) : undefined}
        aria-disabled={disabled || undefined}
        className={cascaderClass('salmon-cascader-item salmon-dropdown-option', p.classNames?.item)}
        style={p.styles?.item}
        data-active={state.active === entry.key ? '' : undefined}
        data-selected={selected || check === 1 ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        onClick={(event) => pick(model, node, pressSource(event))}
        onPointerMove={disabled ? undefined : () => view.set({ active: entry.key })}
      >
        {multiple ? <span className="salmon-dropdown-checkbox" data-state={check === 2 ? 'mixed' : check === 1 ? 'checked' : 'unchecked'} aria-hidden="true" /> : null}
        <span className="salmon-dropdown-option-label">
          {pathNodes(store, node).map((n, level) => {
            const label = store.label(n);
            return (
              <span key={n}>
                {level > 0 ? separator : null}
                {p.highlightMatches ? highlight(label, matchRanges(label, searchText, named, { matchCase: p.matchCase, ignoreAccents: p.ignoreAccents })) : label}
              </span>
            );
          })}
        </span>
      </div>
    );
  };

  return (
    <Popup
      anchorRef={popup.anchorRef}
      context={context}
      control={{ placement: p.placement, matchTriggerWidth: p.matchTriggerWidth }}
      className={cascaderClass('salmon-cascader-popup salmon-dropdown-popup', p.classNames?.popup)}
      style={p.styles?.popup}
      onOutsidePress={popup.onOutsidePress}
      onEscape={popup.onEscape}
      role={sheet ? 'dialog' : undefined}
      aria-label={sheet ? popup.sheetTitle : undefined}
    >
      {popup.search}
      {p.popupHeader !== undefined ? <div className="salmon-dropdown-popup-header">{p.popupHeader}</div> : null}
      {found ? (
        <div
          ref={treeRef}
          id={listId}
          role="tree"
          aria-multiselectable={multiple ? true : undefined}
          {...name}
          className="salmon-cascader-results salmon-dropdown-list"
          style={{ maxBlockSize }}
          onPointerDown={preventFocusLoss}
          onScroll={onResultsScroll}
        >
          {found.map(result)}
        </div>
      ) : (
        <CascaderColumns
          model={model}
          rootRef={treeRef}
          columnClass={p.classNames?.column}
          itemClass={p.classNames?.item}
          rootProps={{ ...name, className: cascaderClass('salmon-cascader-columns', p.classNames?.columns), style: p.styles?.columns, onPointerDown: preventFocusLoss }}
        />
      )}
      {empty ? <div className="salmon-dropdown-empty">{p.renderEmpty ? p.renderEmpty({ reason: searchText ? 'noMatch' : 'noData' }) : (use(ConfigContext)?.renderEmpty?.('Cascader') ?? (searchText ? text.noResults : text.noData))}</div> : null}
      {p.popupFooter !== undefined ? <div className="salmon-dropdown-popup-footer">{p.popupFooter}</div> : null}
      <div ref={liveRef} className="salmon-dropdown-live" aria-live="polite" aria-atomic="true" />
    </Popup>
  );
}

export interface CascaderKeyContext {
  readonly rtl: boolean;
  readonly inSearch: boolean;
  readonly searchText: string;
  readonly results: CascaderResults;
  clearSearch(source: DropdownEventSource): void;
}

/** Keyboard of the open popup. Returns true when the key was handled. */
export function onPopupKey(model: CascaderModel<unknown>, event: ReactKeyboardEvent<HTMLElement>, context: CascaderKeyContext): boolean {
  const { inSearch, searchText, rtl } = context;
  const source: DropdownEventSource = 'keyboard';
  const { store, view } = model;
  const { active, reveal } = view.getState();
  const node = active === null ? -1 : store.nodeOf(active);
  switch (event.key) {
    case 'Escape':
      if (inSearch && searchText) context.clearSearch(source);
      else model.close(source, 'escape');
      return true;
    case 'Tab':
      model.close(source, 'tab');
      return false;
    case 'ArrowUp':
      if (event.altKey) {
        if (!model.multiple && node >= 0 && (!model.isParent(node) || model.props.changeOnSelect)) model.choose(node, source);
        model.close(source, 'keyboard');
        return true;
      }
  }
  const found = context.results.current;
  if (searchText && found) {
    const at = found.indexOf(node);
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (step) {
      for (let q = at < 0 ? 0 : at + step; q >= 0 && q < found.length; q += at < 0 ? 1 : step) {
        const n = found[q] as number;
        if (model.isDisabled(n)) continue;
        view.set({ active: store.model.ids[n] as string, reveal: reveal + 1 });
        break;
      }
      return true;
    }
    if (event.key === 'PageDown' || event.key === 'PageUp') {
      const q = pageRow(found.length, at, event.key === 'PageDown' ? 1 : -1, model.props.maxVisibleItems, (i) => !model.isDisabled(found[i] as number));
      if (q >= 0) view.set({ active: store.model.ids[found[q] as number] as string, reveal: reveal + 1 });
      return true;
    }
    if (event.key === 'Enter') {
      if (at >= 0) pick(model, node, source);
      return true;
    }
    return false;
  }
  // Enter with no active row closes a single Cascader.
  if (event.key === 'Enter' && node < 0) {
    if (!model.multiple) model.close(source, 'keyboard');
    return true;
  }
  return onColumnsKey(model, event, rtl, inSearch);
}
