'use client';
// Transfer: two Listboxes and move buttons. The target list is the `value`
// keys; search, paging and the select-all checkboxes are drawn here, and each
// Listbox only receives the items of its current page.

import { use, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactNode, type UIEvent } from 'react';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { LIST_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { defaultItemDisabled, defaultItemLabel, defaultItemValue } from '../internal/collection/collection.js';
import { foldText } from '../internal/collection/fold.js';
import { Listbox } from '../listbox/Listbox.js';
import { formatListboxText } from '../listbox/locale.js';
import { moveItems } from '../listbox/move.js';
import type { ListboxEventSource, ListboxItemState } from '../listbox/types.js';
import { TRANSFER_DEFAULT_LOCALE_TEXT, type TransferLocaleText } from './locale.js';
import type { TransferDirection, TransferKey, TransferProps, TransferSelection, TransferValueChangeEvent } from './types.js';

const NO_KEYS: readonly TransferKey[] = [];
const NO_SELECTION: TransferSelection = { source: NO_KEYS, target: NO_KEYS };
const noGroup = (): undefined => undefined;

function cx(...parts: (string | undefined | false)[]): string {
  return parts.filter(Boolean).join(' ');
}

function sourceOf(event: ReactMouseEvent): ListboxEventSource {
  // A click without a press count comes from Enter or Space.
  if (event.detail === 0) return 'keyboard';
  return (event.nativeEvent as { pointerType?: string }).pointerType === 'touch' ? 'touch' : 'pointer';
}

function Icon({ path }: { readonly path: string }) {
  return (
    <svg className="salmon-transfer-icon" width={16} height={16} viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

const FORWARD = 'm6 3.5 4.5 4.5L6 12.5';
const BACKWARD = 'M10 3.5 5.5 8l4.5 4.5';
const CROSS = 'm4.5 4.5 7 7m0-7-7 7';

/** Focuses the list of a panel: the default Listbox, else what `renderList` gave `listRef`, else the container around it. */
function focusList(body: HTMLElement | null, custom: HTMLElement | null): void {
  if (!body) return;
  const list = custom ?? body.querySelector<HTMLElement>('.salmon-transfer-list-items') ?? body;
  list.focus();
  if (list.ownerDocument.activeElement !== list) body.focus();
}

/** The focus target of each list. */
interface ListElements {
  readonly body: Record<TransferDirection, HTMLElement | null>;
  readonly custom: Record<TransferDirection, HTMLElement | null>;
}

interface PanelProps<T> {
  readonly props: TransferProps<T>;
  readonly side: TransferDirection;
  readonly id: string;
  readonly items: readonly T[];
  /** Checked keys that are on this side. */
  readonly selected: readonly TransferKey[];
  readonly onSelectedChange: (next: readonly TransferKey[]) => void;
  readonly onRemove: (values: readonly TransferKey[], source: ListboxEventSource) => void;
  readonly elements: ListElements;
  readonly text: TransferLocaleText;
  readonly valueOf: (item: T) => TransferKey;
  readonly labelOf: (item: T) => string;
  readonly disabledOf: (item: T) => boolean;
}

function Panel<T>({ props, side, id, items, selected, onSelectedChange, onRemove, elements, text, valueOf, labelOf, disabledOf }: PanelProps<T>): ReactNode {
  const {
    titles,
    oneWay = false,
    searchable = false,
    searchPlaceholder,
    searchOperator = 'contains',
    matchCase = false,
    ignoreAccents = false,
    onSearchChange,
    showSelectAll = true,
    pageSize,
    maxVisibleItems = 8,
    renderItem,
    renderFooter,
    renderList,
    renderSelectAllLabel,
    onListScroll,
    disabled = false,
    classNames,
    styles,
  } = props;
  const removable = oneWay && side === 'target';
  const title = titles?.[side === 'source' ? 0 : 1];
  const titled = title !== undefined && title !== null;
  const listName = side === 'source' ? text.sourceList : text.targetList;
  const labelId = `${id}-${side}-label`;
  const listId = `${id}-${side}-list`;

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  // Stable refs: a new callback would detach and attach the elements on every render.
  const [setBody] = useState(() => (el: HTMLElement | null) => void (elements.body[side] = el));
  const [setCustom] = useState(() => (el: HTMLElement | null) => void (elements.custom[side] = el));
  const checkboxRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    if (!searchable || !search) return items;
    if (typeof searchOperator === 'function') return items.filter((item) => searchOperator(item, search, side));
    const needle = foldText(search, ignoreAccents, matchCase);
    return items.filter((item) => {
      const label = foldText(labelOf(item), ignoreAccents, matchCase);
      if (searchOperator === 'startsWith') return label.startsWith(needle);
      if (searchOperator === 'endsWith') return label.endsWith(needle);
      return label.includes(needle);
    });
  }, [items, searchable, search, searchOperator, side, matchCase, ignoreAccents, labelOf]);

  // The stored page is clamped while rendering: a search or new data can leave fewer pages.
  const size = pageSize !== undefined && pageSize > 0 ? pageSize : undefined;
  const pageCount = size === undefined ? 1 : Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pageCount - 1);
  const pageItems = useMemo(() => (size === undefined ? filtered : filtered.slice(current * size, (current + 1) * size)), [filtered, size, current]);

  const selectedSet = new Set(selected);
  const select = (values: readonly TransferKey[], on: boolean): void => {
    if (disabled) return;
    const wanted = new Set(values);
    const keys = items.filter((item) => !disabledOf(item)).map(valueOf).filter((key) => wanted.has(key) && selectedSet.has(key) !== on);
    if (keys.length === 0) return;
    const changed = new Set(keys);
    onSelectedChange(on ? [...selected, ...keys] : selected.filter((key) => !changed.has(key)));
  };

  // Select all covers the enabled items that match the search, on every page.
  const selectable = filtered.filter((item) => !disabledOf(item)).map(valueOf);
  const checkedCount = selectable.filter((key) => selectedSet.has(key)).length;
  const all = selectable.length > 0 && checkedCount === selectable.length;
  const mixed = !all && checkedCount > 0;
  const hasSelectAll = showSelectAll && !removable;
  useEffect(() => {
    if (checkboxRef.current) checkboxRef.current.indeterminate = mixed;
  });

  const custom = renderList?.({
    side,
    items: filtered,
    selectedValues: selected,
    disabled,
    onItemSelect: (value, on) => select([value], on),
    onItemsSelect: select,
    onItemsRemove: (values) => {
      if (side === 'source' || disabled) return;
      const body = elements.body.target;
      // The focused control leaves with its row: keep focus in the list.
      if (body?.contains(body.ownerDocument.activeElement)) focusList(body, elements.custom.target);
      onRemove(values, 'api');
    },
    listRef: setCustom,
    labelId,
  });
  const isCustom = custom !== undefined;
  const config = use(ConfigContext);

  const shared = {
    id: listId,
    ref: listRef,
    data: pageItems,
    getItemValue: valueOf,
    getItemLabel: labelOf,
    isItemDisabled: disabledOf,
    disabled,
    maxVisibleItems,
    renderEmpty: () => config?.renderEmpty?.('Transfer') ?? (search ? text.noResults : text.noData),
    classNames: { root: 'salmon-transfer-list', list: 'salmon-transfer-list-items', option: 'salmon-transfer-option', empty: 'salmon-transfer-empty' },
    ...(titled ? { 'aria-labelledby': labelId } : { 'aria-label': listName }),
    ...(onListScroll ? { onScroll: (event: UIEvent<HTMLDivElement>) => onListScroll(side, event) } : {}),
  };
  // A page change remounts the list (`key`), so it starts at the top.
  let list: ReactNode;
  if (isCustom) {
    list = custom;
  } else if (removable) {
    list = (
      <Listbox<T>
        key={current}
        {...shared}
        layout="grid"
        value={null}
        renderItem={(state: ListboxItemState<T>) => (
          <span className="salmon-transfer-row">
            <span className="salmon-transfer-row-label">{renderItem ? renderItem(state) : state.label}</span>
            <button
              type="button"
              className="salmon-transfer-remove"
              aria-label={formatListboxText(text.remove, { label: state.label })}
              disabled={disabled || state.disabled}
              onClick={(event) => {
                // The button leaves with its row: keep focus in the list.
                listRef.current?.focus();
                onRemove([state.value], sourceOf(event));
              }}
            >
              <Icon path={CROSS} />
            </button>
          </span>
        )}
      />
    );
  } else {
    const pageKeys = pageItems.map(valueOf);
    const onPage = new Set(pageKeys);
    list = (
      <Listbox<T>
        key={current}
        {...shared}
        multiple
        indicator="checkbox"
        // Transfer has no groups; a `group` field of the data is not one.
        getItemGroup={noGroup}
        value={selected.filter((key) => onPage.has(key))}
        // The Listbox only knows its page: keep the checks of the other items.
        onValueChange={(next) => onSelectedChange([...selected.filter((key) => !onPage.has(key)), ...next])}
        {...(renderItem ? { renderItem } : {})}
      />
    );
  }

  const count = selected.length > 0 ? `${selected.length}/${items.length}` : String(items.length);
  const footer = renderFooter?.({ side, items: filtered, selectedValues: selected });

  return (
    <div className={cx('salmon-transfer-panel', classNames?.panel)} style={styles?.panel} role="group" aria-labelledby={labelId} data-side={side}>
      <div className={cx('salmon-transfer-header', classNames?.header)} style={styles?.header}>
        {hasSelectAll ? (
          <span className="salmon-transfer-checkbox" data-state={all ? 'checked' : mixed ? 'mixed' : 'unchecked'}>
            <input
              ref={checkboxRef}
              type="checkbox"
              className="salmon-transfer-checkbox-input"
              aria-label={text.selectAll}
              aria-controls={isCustom ? undefined : listId}
              checked={all}
              disabled={disabled || selectable.length === 0}
              onChange={() => select(selectable, !all)}
            />
          </span>
        ) : null}
        <span className="salmon-transfer-count">{renderSelectAllLabel ? renderSelectAllLabel({ side, selectedCount: selected.length, totalCount: items.length }) : count}</span>
        <span id={labelId} className={titled ? cx('salmon-transfer-title', classNames?.title) : 'salmon-transfer-hidden'} style={titled ? styles?.title : undefined}>
          {titled ? title : listName}
        </span>
      </div>
      {searchable ? (
        <div className={cx('salmon-transfer-search', classNames?.search)} style={styles?.search}>
          <input
            type="text"
            className="salmon-transfer-search-input"
            value={search}
            placeholder={searchPlaceholder}
            aria-label={text.searchLabel}
            aria-controls={isCustom ? undefined : listId}
            autoComplete="off"
            disabled={disabled}
            onChange={(event) => {
              setSearch(event.target.value);
              onSearchChange?.(event.target.value, side);
            }}
          />
        </div>
      ) : null}
      <div
        ref={setBody}
        tabIndex={isCustom ? -1 : undefined}
        className={cx('salmon-transfer-body', classNames?.list)}
        style={styles?.list}
        data-custom={isCustom ? '' : undefined}
        // A scroll event does not bubble: the default list reports its own.
        onScroll={isCustom && onListScroll ? (event) => onListScroll(side, event) : undefined}
      >
        {list}
      </div>
      {size !== undefined && !isCustom ? (
        <div className={cx('salmon-transfer-pagination', classNames?.pagination)} style={styles?.pagination}>
          <button type="button" className="salmon-transfer-page" aria-label={text.previousPage} disabled={disabled || current === 0} onClick={() => setPage(current - 1)}>
            <Icon path={BACKWARD} />
          </button>
          <span className="salmon-transfer-page-status">{`${current + 1} / ${pageCount}`}</span>
          <button type="button" className="salmon-transfer-page" aria-label={text.nextPage} disabled={disabled || current >= pageCount - 1} onClick={() => setPage(current + 1)}>
            <Icon path={FORWARD} />
          </button>
        </div>
      ) : null}
      {footer !== undefined && footer !== null && footer !== false ? (
        <div className={cx('salmon-transfer-footer', classNames?.footer)} style={styles?.footer}>
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/** Moves items between a source list and a target list. `value` holds the keys of the target list. */
export function Transfer<T>(ownProps: TransferProps<T>): ReactNode {
  // The form and `ConfigProvider` fill in a `size`, which the lists do not have.
  const props: TransferProps<T> & { readonly size?: unknown } = useFormControl(ownProps, LIST_CONTROL);
  const {
    data,
    getItemValue,
    getItemLabel,
    isItemDisabled,
    value: valueProp,
    defaultValue,
    onValueChange,
    selection: selectionProp,
    defaultSelection,
    onSelectionChange,
    titles: _titles,
    actionLabels,
    oneWay = false,
    searchable: _searchable,
    searchPlaceholder: _searchPlaceholder,
    searchOperator: _searchOperator,
    matchCase: _matchCase,
    ignoreAccents: _ignoreAccents,
    onSearchChange: _onSearchChange,
    showSelectAll: _showSelectAll,
    pageSize: _pageSize,
    maxVisibleItems = 8,
    renderItem: _renderItem,
    renderFooter: _renderFooter,
    renderList: _renderList,
    renderSelectAllLabel: _renderSelectAllLabel,
    onListScroll: _onListScroll,
    disabled = false,
    invalid = false,
    warning = false,
    name: _name,
    size: _size,
    localeText: ownText,
    fullWidth,
    className,
    style,
    classNames,
    styles,
    ref,
    ...dom
  } = props;
  const id = useId();
  const [elements] = useState<ListElements>(() => ({ body: { source: null, target: null }, custom: { source: null, target: null } }));
  const localeText = useLocaleText('transfer', ownText);
  const text: TransferLocaleText = { ...TRANSFER_DEFAULT_LOCALE_TEXT, ...localeText };
  const valueOf = (getItemValue ?? defaultItemValue) as (item: T) => TransferKey;
  const labelOf = (getItemLabel ?? defaultItemLabel) as (item: T) => string;
  const disabledOf = (isItemDisabled ?? defaultItemDisabled) as (item: T) => boolean;

  const [value, setValue] = useControllableState<readonly TransferKey[], [TransferValueChangeEvent<T>]>(valueProp, defaultValue ?? NO_KEYS, onValueChange, 'Transfer value');
  const [selection, setSelection] = useControllableState<TransferSelection>(selectionProp, defaultSelection ?? NO_SELECTION, onSelectionChange, 'Transfer selection');

  const sourceItems = useMemo(() => {
    const inTarget = new Set(value);
    return data.filter((item) => !inTarget.has(valueOf(item)));
  }, [data, value, valueOf]);
  const targetItems = useMemo(() => {
    const byKey = new Map(data.map((item) => [valueOf(item), item]));
    // Keys without an item are not listed, but stay in `value`.
    return value.flatMap((key) => (byKey.has(key) ? [byKey.get(key) as T] : []));
  }, [data, value, valueOf]);

  const checkedOn = (items: readonly T[], keys: readonly TransferKey[]): readonly TransferKey[] => {
    if (keys.length === 0) return NO_KEYS;
    const present = new Set(items.map(valueOf));
    return keys.filter((key) => present.has(key));
  };
  const sourceSelected = checkedOn(sourceItems, selection.source);
  const targetSelected = checkedOn(targetItems, selection.target);
  const canMove = (items: readonly T[], keys: readonly TransferKey[]): boolean => {
    if (disabled || keys.length === 0) return false;
    const checked = new Set(keys);
    return items.some((item) => checked.has(valueOf(item)) && !disabledOf(item));
  };

  const move = (to: TransferDirection, keys: readonly TransferKey[], source: ListboxEventSource): void => {
    const from: TransferDirection = to === 'target' ? 'source' : 'target';
    const movable = (to === 'target' ? sourceItems : targetItems).filter((item) => !disabledOf(item));
    const [, moved] = moveItems<T>(movable, [], keys, undefined, valueOf);
    if (disabled || moved.length === 0) return;
    const values = moved.map(valueOf);
    const gone = new Set(values);
    setValue(to === 'target' ? [...values, ...value] : value.filter((key) => !gone.has(key)), { source, to, values, items: moved, previousValue: value });
    if (selection[from].length > 0) setSelection({ ...selection, [from]: NO_KEYS });
  };

  const panel = (side: TransferDirection): ReactNode => (
    <Panel<T>
      props={props}
      side={side}
      id={id}
      items={side === 'source' ? sourceItems : targetItems}
      selected={side === 'source' ? sourceSelected : targetSelected}
      onSelectedChange={(next) => setSelection({ ...selection, [side]: next })}
      onRemove={(keys, source) => move('source', keys, source)}
      elements={elements}
      text={text}
      valueOf={valueOf}
      labelOf={labelOf}
      disabledOf={disabledOf}
    />
  );

  const action = (to: TransferDirection, enabled: boolean): ReactNode => {
    const label = actionLabels?.[to === 'target' ? 0 : 1];
    const labelled = label !== undefined && label !== null && label !== '';
    return (
      <button
        type="button"
        className={cx('salmon-transfer-action', classNames?.action)}
        style={styles?.action}
        aria-label={labelled ? undefined : to === 'target' ? text.moveToTarget : text.moveToSource}
        disabled={!enabled}
        onClick={(event) => {
          // This button is disabled once the items leave: focus goes to the list that receives them.
          focusList(elements.body[to], elements.custom[to]);
          move(to, to === 'target' ? sourceSelected : targetSelected, sourceOf(event));
        }}
      >
        {to === 'source' ? <Icon path={BACKWARD} /> : null}
        {labelled ? <span>{label}</span> : null}
        {to === 'target' ? <Icon path={FORWARD} /> : null}
      </button>
    );
  };

  return (
    <div
      {...dom}
      ref={ref}
      role="group"
      className={cx('salmon-transfer', className, classNames?.root)}
      style={{ '--salmon-transfer-rows': maxVisibleItems, ...styles?.root, ...style } as CSSProperties}
      data-disabled={disabled ? '' : undefined}
      data-invalid={invalid ? '' : undefined}
      data-warning={warning ? '' : undefined}
      data-full-width={fullWidth ? '' : undefined}
      data-one-way={oneWay ? '' : undefined}
    >
      {/* The root is the size container: the lists stack when it is narrow. */}
      <div className="salmon-transfer-content">
        {panel('source')}
        <div className={cx('salmon-transfer-actions', classNames?.actions)} style={styles?.actions}>
          {action('target', canMove(sourceItems, sourceSelected))}
          {oneWay ? null : action('source', canMove(targetItems, targetSelected))}
        </div>
        {panel('target')}
      </div>
    </div>
  );
}
