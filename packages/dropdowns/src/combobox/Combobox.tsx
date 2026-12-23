'use client';

// Combobox: the APG editable combobox with list autocomplete. The
// `<input role="combobox">` keeps DOM focus; the popup
// is driven by `aria-activedescendant`. Covers ComboBox, AutoComplete
// (`creatable showTrigger={false}`), the typing MultiSelect (`multiple`,
// chips, `creatable`, `commitOnBlur`) and MultiColumn ComboBox (`columns`,
// a lazy `role="grid"` popup).

import { use, lazy, Suspense, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentPropsWithRef, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent as ReactMouseEvent, type ReactNode, type Ref } from 'react';
import type { SortDescriptor } from '@salmonui/core/data';
import { foldText } from '../internal/collection/fold.js';
import type { DropdownValue } from '../dropdown/types.js';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { isRtl } from '@salmonui/core/internal/position';
import { DEV } from '@salmonui/core/internal/dev';
import { Adornment, changeEvent, controlClass, controlData, isImeKey, resolvePopupContext, usePopupModule, type PopupContext, HiddenSelect, Icon, ICON_CHEVRON, ICON_X, moreValues, partClass, partStyle, preventFocusLoss, rootClass, sourceOf, Spinner, useDropdownController, useFitCount } from '../dropdown/core.js';
import { DROPDOWN_DEFAULT_LOCALE_TEXT } from '../dropdown/locale.js';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';

import type { DropdownCommonProps, DropdownDomProps, DropdownEventSource, DropdownFieldProps, DropdownLocaleText, DropdownOpenChangeEvent, DropdownOpenChangeReason, DropdownValueChangeEvent } from '../dropdown/types.js';
import { compareBy, type ComboboxColumn, type ComboboxSort } from './columns.js';

export const COMBOBOX_DEFAULT_LOCALE_TEXT: DropdownLocaleText = DROPDOWN_DEFAULT_LOCALE_TEXT;

// The `columns` grid popup is a lazy chunk (not in the initial JS).
const ColumnsGrid = lazy(() => import('./columns-grid.js'));

const EMPTY: readonly DropdownValue[] = Object.freeze([]);

export type ComboboxInputChangeReason = 'input' | 'select' | 'clear' | 'escape' | 'blur' | 'reset';

export interface ComboboxInputChangeEvent {
  readonly source: DropdownEventSource;
  readonly reason: ComboboxInputChangeReason;
}

// `DropdownFieldProps` are handled by the public wrapper (`ComboboxField.tsx`); this
// bare control never reads them, so internal consumers do not pass them.
interface ComboboxOwnProps<Item> extends DropdownCommonProps<Item>, DropdownFieldProps, DropdownDomProps {
  /** Text of the input (reactive); `onInputChange` reports every edit. */
  readonly inputValue?: string;
  readonly defaultInputValue?: string;
  readonly onInputChange?: (text: string, event: ComboboxInputChangeEvent) => void;
  /** Committed text without a matching item becomes the value. Default `false`. */
  readonly creatable?: boolean;
  /** Builds the item for created text; `null` rejects it. Default: the text itself. */
  readonly onCreateItem?: (text: string) => Item | null;
  /** Completes the first match inline (`aria-autocomplete="both"`). */
  readonly autofill?: boolean;
  /** The dropdown button (not in the tab order). Default `true`. */
  readonly showTrigger?: boolean;
  /** A click in the input opens the popup. Default `true`. */
  readonly openOnClick?: boolean;
  /** Typed text is committed (created) when focus leaves. */
  readonly commitOnBlur?: boolean;
  /** Characters that split typed or pasted text into values (`multiple`): each part selects the item with that label, or is created with `creatable`. */
  readonly tokenSeparators?: readonly string[] | undefined;
  /** Longer chip labels are cut to this many characters and an ellipsis; the whole label stays in `title`. */
  readonly maxChipLength?: number | undefined;
  /** The option whose label is the typed text, else the first match, becomes active while typing, so Enter picks it. Default `true`; `false` with `creatable`, where Enter creates the typed text. */
  readonly autoHighlight?: boolean | undefined;
  /** Table popup (MultiColumn ComboBox): a lightweight `role="grid"`. */
  readonly columns?: readonly ComboboxColumn<Item>[];
  /** Fixed row height of the `columns` popup in px. */
  readonly rowHeight?: number;
  readonly gridLines?: 'default' | 'both' | 'none' | 'horizontal' | 'vertical';
  readonly striped?: boolean;
  /** Header sorting of the `columns` popup. Default `true`. */
  readonly sorting?: boolean | ComboboxSort;
  /** The `<input role="combobox">`. */
  readonly ref?: Ref<HTMLInputElement>;
}

export interface ComboboxSingleProps<Item> extends ComboboxOwnProps<Item> {
  readonly multiple?: false;
  readonly value?: DropdownValue | null;
  readonly defaultValue?: DropdownValue | null;
  readonly onValueChange?: (value: DropdownValue | null, event: DropdownValueChangeEvent<Item>) => void;
}

export interface ComboboxMultipleProps<Item> extends ComboboxOwnProps<Item> {
  readonly multiple: true;
  readonly value?: readonly DropdownValue[];
  readonly defaultValue?: readonly DropdownValue[];
  readonly onValueChange?: (value: readonly DropdownValue[], event: DropdownValueChangeEvent<Item>) => void;
}

export type ComboboxProps<Item = unknown> = ComboboxSingleProps<Item> | ComboboxMultipleProps<Item>;

export type AutoCompleteInputProps = ComponentPropsWithRef<'input'>;

/** Internal: `AutoComplete` on the same control. The text is the value, so typed text is never matched, created or reverted. */
export interface FreeText {
  /** Arrow keys show the active option's value in the input. */
  readonly backfill: boolean;
  readonly renderInput?: ((props: AutoCompleteInputProps) => ReactNode) | undefined;
  onReset(): void;
}

/** The parts of `text` between `separators`, or null when it holds none. */
export function splitTokens(text: string, separators: readonly string[]): string[] | null {
  const used = separators.filter((s) => s !== '' && text.includes(s));
  if (!used.length) return null;
  let parts = [text];
  for (const s of used) parts = parts.flatMap((part) => part.split(s));
  return parts.map((part) => part.trim()).filter(Boolean);
}

const toArray = (value: DropdownValue | null | readonly DropdownValue[] | undefined): readonly DropdownValue[] => (value == null ? EMPTY : Array.isArray(value) ? (value as readonly DropdownValue[]) : [value as DropdownValue]);

export function Combobox<Item = unknown>(props: ComboboxProps<Item> & { readonly freeText?: FreeText | undefined }) {
  const {
    open: openProp,
    defaultOpen,
    onOpenChange,
    matchCase = false,
    ignoreAccents = false,
    minSearchLength = 0,
    searchFields,
    clearable = true,
    placeholder,
    disabled = false,
    readOnly = false,
    name,
    required,
    form,
    id,
    maxSelected,
    closeOnSelect,
    maxVisibleValues,
    renderChip,
    renderMoreValues,
    getChipProps,
    className,
    style,
    size,
    fullWidth,
    startAdornment,
    endAdornment,
    icons,
    warning: _warning,
    variant: _variant,
    placement: _placement,
    matchTriggerWidth: _matchTriggerWidth,
    onPopupScroll: _onPopupScroll,
    onScrollToEnd: _onScrollToEnd,
    searchSort: _searchSort,
    tokenSeparators,
    maxChipLength,
    autoHighlight,
    freeText,
    inputValue: inputValueProp,
    defaultInputValue,
    onInputChange,
    creatable = false,
    onCreateItem,
    autofill = false,
    showTrigger = true,
    openOnClick = true,
    commitOnBlur = false,
    columns,
    rowHeight,
    gridLines = 'default',
    striped = false,
    sorting = true,
    ref,
    multiple: multipleProp,
    value: valueProp,
    defaultValue,
    onValueChange,
    data: _data,
    getItemValue: _getItemValue,
    getItemLabel: _getItemLabel,
    getItemGroup: _getItemGroup,
    getItemIcon: _getItemIcon,
    isItemDisabled: _isItemDisabled,
    selectedItems: _selectedItems,
    searchOperator: _searchOperator,
    debounce: _debounce,
    maxResults: _maxResults,
    query: _query,
    virtualization: _virtualization,
    maxVisibleItems: _maxVisibleItems,
    popupMode: _popupMode,
    autoFocus,
    indicator: _indicator,
    showSelectAll: _showSelectAll,
    groupSelection: _groupSelection,
    hideSelected: _hideSelected,
    valueSeparator: _valueSeparator,
    locale: localeProp,
    renderItem: _renderItem,
    renderValue: _renderValue,
    renderGroupHeader: _renderGroupHeader,
    renderEmpty: _renderEmpty,
    renderError: _renderError,
    renderLoading: _renderLoading,
    popupHeader: _popupHeader,
    popupFooter: _popupFooter,
    getItemProps: _getItemProps,
    highlightMatches: _highlightMatches,
    loading: _loading,
    onLoadError: _onLoadError,
    localeText: localeTextProp,
    classNames: _classNames,
    styles: _styles,
    ...dom
  } = props;
  const multiple = multipleProp === true;
  const reactId = useId();
  const listId = `${reactId}-listbox`;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const chipsRef = useRef<HTMLSpanElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const composing = useRef(false);
  // Search text held while an IME composes: the list keeps its results until composition ends.
  const [heldSearch, setHeldSearch] = useState<string | null>(null);

  const [initial] = useState(() => toArray(defaultValue));
  const [values, setValues] = useControllableState<readonly DropdownValue[], [DropdownValueChangeEvent<Item>]>(
    valueProp === undefined ? undefined : toArray(valueProp),
    initial,
    onValueChange
      ? (next, event) => {
          if (multiple) (onValueChange as ComboboxMultipleProps<Item>['onValueChange'])?.(next, event);
          else (onValueChange as ComboboxSingleProps<Item>['onValueChange'])?.(next[0] ?? null, event);
        }
      : undefined,
    DEV ? 'Combobox value' : undefined,
  );
  const [open, setOpenState] = useControllableState<boolean, [DropdownOpenChangeEvent]>(openProp, false, onOpenChange, DEV ? 'Combobox open' : undefined);
  const [popupContext, setPopupContext] = useState<PopupContext | null>(null);
  const config = use(ConfigContext);
  const popupModule = usePopupModule();
  // Typed text: `null` while the input shows the committed value (no filtering).
  const [typed, setTyped] = useState<string | null>(defaultInputValue ?? null);
  // Inline completion of `autofill` (shown, not searched).
  const [completion, setCompletion] = useState<string | null>(null);
  // Value of the option the arrow keys reached (`backfill`): shown, not searched or reported.
  const [preview, setPreview] = useState<string | null>(null);
  const [extraItems, setExtraItems] = useState<ReadonlyMap<DropdownValue, Item>>(() => new Map());
  const [sortBy, setSortBy] = useState<readonly SortDescriptor[]>(() => (typeof sorting === 'object' && sorting.sortBy ? sorting.sortBy : []));
  const sortByProp = typeof sorting === 'object' ? sorting.sortBy : undefined;
  useEffect(() => {
    // `sorting.sortBy` is reactive: re-applied when it changes.
    if (sortByProp) setSortBy(sortByProp);
    // Keyed by value: an inline `sorting={{ sortBy: [...] }}` must not undo the user's sort on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(sortByProp)]);

  const compare = useMemo(() => (columns && sortBy.length ? compareBy<Item>(sortBy, columns) : undefined), [columns, sortBy]);
  const searchTextOf = useMemo(() => (columns && searchFields?.length ? (item: Item) => searchFields.map((f) => String((item as Record<string, unknown>)[f] ?? '')).join(' ') : undefined), [columns, searchFields]);
  const liveSearch = inputValueProp !== undefined ? (typed !== null ? inputValueProp : '') : (typed ?? '');
  const searchText = heldSearch ?? liveSearch;
  const ctl = useDropdownController<Item>({
    kind: 'combobox',
    props,
    localeText: useLocaleText('combobox', localeTextProp),
    locale: useLocale(localeProp),
    multiple,
    values,
    setValues,
    open,
    listId,
    searchText: searchText.length >= minSearchLength ? searchText : '',
    extraItems,
    wantSearch: true,
    defaultOperator: 'startsWith',
    searchTextOf,
    compare,
    sorting: columns && sortBy.length ? sortBy : undefined,
  });
  const { store, text } = ctl;
  const highlight = autofill || (autoHighlight ?? (ctl.searchText !== '' && !creatable));

  const selectedLabel = !multiple && values.length ? ctl.labelFor(values[0] as DropdownValue) : '';
  const shown = preview ?? inputValueProp ?? completion ?? typed ?? (multiple ? '' : selectedLabel);

  // Inline completion: select the completed part after render (never while composing).
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el || completion === null || typed === null) return;
    if (el.ownerDocument.activeElement === el) el.setSelectionRange(typed.length, completion.length, 'forward');
  }, [completion, typed]);

  useEffect(() => {
    if (defaultOpen && openProp === undefined) setOpenState(true, Object.freeze({ source: 'api', reason: 'trigger' }));
    // Read once at mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (open && !popupContext && rootRef.current) setPopupContext(resolvePopupContext('popover', rootRef.current, config));
  }, [open, popupContext]);

  const wasOpen = useRef(false);
  useLayoutEffect(() => {
    if (open && popupContext && popupModule && !wasOpen.current) {
      wasOpen.current = true;
      store.set({ first: 0, last: 0 });
      if (store.getState().active === -1 && (freeText ? autoHighlight : typed === null)) ctl.setActive(ctl.initialActive());
      else if (store.getState().active === -1 && highlight) ctl.activateMatch();
      else ctl.setActive(store.getState().active);
    } else if (!open && wasOpen.current) {
      wasOpen.current = false;
      store.set({ active: -1, first: 0, last: 0 });
    }
  });

  useEffect(() => {
    if (!open || !popupContext || !popupModule) return;
    const sync = (): void => {
      const el = inputRef.current;
      if (!el) return;
      const active = store.getState().active;
      if (active < 0) el.removeAttribute('aria-activedescendant');
      else el.setAttribute('aria-activedescendant', ctl.optionId(active));
    };
    sync();
    const unsubscribe = store.subscribe(sync);
    return () => {
      unsubscribe();
      inputRef.current?.removeAttribute('aria-activedescendant');
    };
  }, [open, popupContext, popupModule, store, ctl.listId]);

  // A new search resets the window; the exact or first match becomes active.
  useLayoutEffect(() => {
    if (!open || !popupContext || typed === null) return;
    store.set({ active: -1, first: 0, last: 0 });
    if (ctl.listRef.current) ctl.listRef.current.scrollTop = 0;
    if (highlight) ctl.activateMatch();
    // Only when a new result set arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctl.resultKey]);

  const setOpen = (next: boolean, source: DropdownEventSource, reason: DropdownOpenChangeReason): void => {
    if (next === open) return;
    if (next) {
      if (disabled || readOnly) return;
      if (rootRef.current) setPopupContext(resolvePopupContext('popover', rootRef.current, config));
    } else setPreview(null);
    setOpenState(next, Object.freeze({ source, reason }));
  };

  /** `label`: the text the input shows when `next` is `null` (the label of the value being committed). */
  const setText = (next: string | null, source: DropdownEventSource, reason: ComboboxInputChangeReason, label = selectedLabel): void => {
    setTyped(next);
    setCompletion(null);
    setPreview(null);
    onInputChange?.(next ?? label, Object.freeze({ source, reason }));
  };

  /** Creates (or finds) the item for `raw` text and commits it. Returns its label, or null when nothing matches. */
  const create = (raw: string, source: DropdownEventSource): string | null => {
    const t = raw.trim();
    if (!t || freeText) return null;
    // An existing label (case-insensitive) selects that item instead.
    const i = findLabel(t, true);
    if (i >= 0) {
      commitValue(ctl.collection.value(i), source, multiple ? 'add' : 'select');
      return ctl.collection.label(i);
    }
    if (!creatable) return null;
    const item = onCreateItem ? onCreateItem(t) : (t as unknown as Item);
    if (item === null || item === undefined) return null;
    const value = ctl.valueOf(item);
    if (multiple && maxSelected !== undefined && values.length >= maxSelected && !values.includes(value)) return null;
    const map = new Map(extraItems);
    map.set(value, item);
    setExtraItems(map);
    if (multiple) {
      if (!values.includes(value)) ctl.commit([...values, value], 'create', source, [item]);
    } else ctl.commit([value], 'create', source, [item]);
    return ctl.labelOf(item);
  };

  /** Adds the parts of `text` as values (`tokenSeparators`); false when it holds no separator. */
  const addTokens = (raw: string): boolean => {
    const tokens = multiple && tokenSeparators ? splitTokens(raw, tokenSeparators) : null;
    if (!tokens) return false;
    const next = values.slice();
    const map = new Map(extraItems);
    const created: Item[] = [];
    for (const token of tokens) {
      if (maxSelected !== undefined && next.length >= maxSelected) break;
      const i = findLabel(token, true);
      const item = i >= 0 ? (ctl.collection.items[i] as Item) : creatable ? (onCreateItem ? onCreateItem(token) : (token as unknown as Item)) : null;
      if (item === null || item === undefined) continue;
      const value = ctl.valueOf(item);
      if (next.includes(value)) continue;
      next.push(value);
      if (i < 0) map.set(value, item), created.push(item);
    }
    if (created.length) setExtraItems(map);
    if (next.length > values.length) ctl.commit(next, created.length ? 'create' : 'add', 'keyboard', created);
    setText('', 'keyboard', 'select');
    return true;
  };

  /** First enabled item whose folded label equals (`exact`) or starts with `text`, or -1. */
  const findLabel = (text: string, exact: boolean): number => {
    const q = foldText(text, ignoreAccents, matchCase);
    const n = ctl.collection.size;
    for (let i = 0; i < n; i++) {
      if (ctl.collection.disabled(i)) continue;
      const l = foldText(ctl.collection.label(i), ignoreAccents, matchCase);
      if (exact ? l === q : l.startsWith(q)) return i;
    }
    return -1;
  };

  const commitValue = (value: DropdownValue, source: DropdownEventSource, reason: 'select' | 'add'): void => {
    if (multiple) {
      if (!values.includes(value)) ctl.commit([...values, value], reason, source);
    } else if (values[0] !== value) ctl.commit([value], 'select', source);
  };

  const chooseRow = (row: number, source: DropdownEventSource): void => {
    const item = multiple ? undefined : ctl.rowInfo(row).item;
    const changed = ctl.choose(row, source, multiple ? 'add' : 'select');
    if (!changed) return;
    setText(multiple ? '' : null, source, 'select', item === undefined ? '' : ctl.labelOf(item));
    if (closeOnSelect ?? !multiple) setOpen(false, source, 'select');
  };

  const onChoose = (row: number, event: ReactMouseEvent): void => {
    chooseRow(row, sourceOf(event));
    inputRef.current?.focus({ preventScroll: true });
  };

  /** Focus left the control: commit or revert the typed text, close. */
  const settle = (source: DropdownEventSource): void => {
    if (typed !== null && !freeText) {
      if (multiple) {
        if (commitOnBlur && typed.trim()) create(typed, source);
        setText(multiple ? '' : null, source, 'blur');
      } else {
        const t = typed.trim();
        let label: string | null = '';
        if (t === '') {
          if (values.length) ctl.clear(source);
        } else label = create(t, source);
        setText(null, source, 'blur', label ?? selectedLabel);
      }
    }
    if (open) setOpen(false, source, 'blur');
  };

  /** Whether `node` is inside the popup (a portal: outside the root in the DOM). */
  const inPopup = (node: Node | null): boolean => !!node && !!ctl.listRef.current?.closest('.salmon-dropdown-popup')?.contains(node);

  // Chips.
  const items = values.map((v) => ctl.itemFor(v));
  const labels = values.map((v, i) => {
    const it = items[i];
    return it === undefined ? String(v) : ctl.labelOf(it);
  });
  const responsive = multiple && maxVisibleValues === 'responsive';
  const fit = useFitCount(fieldRef, values.length, responsive ? `${size}|${maxChipLength}|${disabled || readOnly}|${labels.join('|')}` : '', responsive);
  const maxChips = typeof maxVisibleValues === 'number' ? maxVisibleValues : responsive ? fit.count : values.length;

  const focusChip = (index: number): void => {
    const buttons = chipsRef.current?.querySelectorAll<HTMLButtonElement>('.salmon-combobox-chip-remove');
    if (!buttons?.length) return;
    const i = Math.max(0, Math.min(buttons.length - 1, index));
    buttons[i]?.focus();
  };

  const move = (to: 'next' | 'prev' | 'pageDown' | 'pageUp'): void => {
    const row = ctl.move(to);
    const item = freeText?.backfill && row >= 0 ? ctl.rowInfo(row).item : undefined;
    if (item !== undefined) setPreview(String(ctl.valueOf(item)));
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>): void => {
    if (event.defaultPrevented || disabled) return;
    // IME composition: no filtering, autofill or Enter commit until it ends.
    if (composing.current || isImeKey(event)) return;
    const { key, altKey } = event;
    const el = event.currentTarget;
    let handled = true;
    switch (key) {
      case 'ArrowDown':
        if (!open) {
          setOpen(true, 'keyboard', 'keyboard');
          if (!altKey && store.getState().active === -1) store.set({ active: -1 });
        } else if (!altKey) move('next');
        break;
      case 'ArrowUp':
        if (!open) {
          if (altKey) break;
          setOpen(true, 'keyboard', 'keyboard');
        } else if (altKey) setOpen(false, 'keyboard', 'keyboard');
        else move('prev');
        break;
      case 'PageDown':
        if (!open) return;
        move('pageDown');
        break;
      case 'PageUp':
        if (!open) return;
        move('pageUp');
        break;
      case 'Enter': {
        const active = store.getState().active;
        if (open && active !== -1) chooseRow(active, 'keyboard');
        else if (typed !== null && typed.trim()) {
          const label = create(typed, 'keyboard');
          if (label !== null) {
            setText(multiple ? '' : null, 'keyboard', 'select', label);
            if (closeOnSelect ?? !multiple) setOpen(false, 'keyboard', 'select');
          } else handled = showing;
        } else handled = showing;
        if (open && !multiple && active === -1 && !ctl.stale) setOpen(false, 'keyboard', 'keyboard');
        break;
      }
      case 'Escape': {
        const clears = !multiple && values.length > 0 && clearable;
        const rest = freeText ? (clearable ? '' : shown) : clears ? '' : selectedLabel;
        if (showing) {
          setOpen(false, 'keyboard', 'escape');
          if (completion !== null) setCompletion(null);
        } else if (!readOnly && shown !== rest) {
          // A second Escape clears the input; with nothing to clear the key is left to a dialog around it.
          setText(multiple ? '' : null, 'keyboard', 'escape', rest);
          if (clears) ctl.clear('keyboard');
        } else handled = false;
        break;
      }
      case 'Tab':
        handled = false;
        break;
      case 'Backspace':
        // Backspace on an empty input removes the last chip.
        if (multiple && el.value === '' && values.length && !readOnly) ctl.remove(values[values.length - 1] as DropdownValue, 'keyboard');
        else handled = false;
        break;
      case 'ArrowLeft':
      case 'ArrowRight': {
        const back = isRtl(el) ? 'ArrowRight' : 'ArrowLeft';
        if (multiple && key === back && el.selectionStart === 0 && el.selectionEnd === 0 && values.length) focusChip(values.length - 1);
        else handled = false;
        break;
      }
      default:
        handled = false;
    }
    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const onChipKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number, value: DropdownValue): void => {
    const el = event.currentTarget;
    const rtl = isRtl(el);
    const prev = rtl ? 'ArrowRight' : 'ArrowLeft';
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';
    let handled = true;
    if (event.key === prev) focusChip(index - 1);
    else if (event.key === next) {
      // Only the shown chips have a button.
      if (index >= Math.min(values.length, maxChips) - 1) inputRef.current?.focus();
      else focusChip(index + 1);
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      ctl.remove(value, 'keyboard');
      if (values.length <= 1) inputRef.current?.focus();
      else queueMicrotask(() => focusChip(event.key === 'Backspace' ? index - 1 : index));
    } else if (event.key === 'Escape' || event.key === 'Tab' && !event.shiftKey) {
      handled = event.key === 'Escape';
      inputRef.current?.focus();
    } else handled = false;
    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const setRef = useMergedRef(ref, inputRef);

  let valuesNode: ReactNode = null;
  if (multiple && values.length) {
    {
      const max = maxChips;
      valuesNode = (
        <span ref={chipsRef} role="list" aria-label={text.selectedValues} className="salmon-combobox-chips">
          {values.slice(0, max).map((v, i) => {
            const it = items[i];
            const label = labels[i] as string;
            const cut = maxChipLength !== undefined && label.length > maxChipLength ? `${label.slice(0, maxChipLength)}…` : label;
            const extra = it !== undefined ? getChipProps?.(it) : undefined;
            const { className: extraClass, style: extraStyle, ...dataProps } = extra ?? {};
            const remove = (): void => ctl.remove(v, 'api');
            return (
              <span
                {...dataProps}
                key={String(v)}
                role="listitem"
                data-fit={responsive ? '' : undefined}
                className={partClass(`salmon-combobox-chip${extraClass ? ` ${extraClass}` : ''}`, props as never, 'chip')}
                style={extraStyle || props.styles?.chip ? { ...props.styles?.chip, ...extraStyle } : undefined}
              >
                <span className="salmon-combobox-chip-label" title={cut === label ? undefined : label}>{renderChip && it !== undefined ? renderChip({ item: it, label, remove, disabled }) : cut}</span>
                {!disabled && !readOnly ? (
                  <button
                    type="button"
                    tabIndex={-1}
                    className="salmon-combobox-chip-remove"
                    aria-label={text.removeValue(label)}
                    onPointerDown={preventFocusLoss}
                    onClick={(event) => {
                      ctl.remove(v, sourceOf(event));
                      inputRef.current?.focus({ preventScroll: true });
                    }}
                    onKeyDown={(event) => onChipKeyDown(event, i, v)}
                  >
                    {icons?.remove ?? <Icon d={ICON_X} size={14} />}
                  </button>
                ) : null}
              </span>
            );
          })}
          {values.length > max || fit.measuring ? (
            <span role="listitem" data-fit-more={responsive ? '' : undefined} className="salmon-combobox-chip salmon-combobox-more">
              {moreValues(renderMoreValues, text, values.length > max ? values.slice(max) : values, ctl.itemsFor, ctl.labelFor)}
            </span>
          ) : null}
        </span>
      );
    }
  }

  const labelledBy = dom['aria-labelledby'];
  const label = dom['aria-label'];
  const hasPopup = columns ? 'grid' : 'listbox';
  const empty = values.length === 0;
  const body = columns ? (
    <Suspense fallback={null}>
      <ColumnsGrid
        ctl={ctl as never}
        columns={columns as never}
        rowHeight={rowHeight}
        gridLines={gridLines}
        striped={striped}
        sortBy={sortBy}
        sortable={sorting !== false}
        multiSort={typeof sorting === 'object' && sorting.multiple === true}
        onSort={setSortBy}
        onChoose={onChoose}
        labelledBy={labelledBy}
        label={label}
      />
    </Suspense>
  ) : undefined;

  // Free text without a match (or without options) shows no popup, unless `renderEmpty` has something to say.
  const showing = open && !(freeText && ctl.count === 0 && !ctl.loading && ctl.remoteState.status !== 'error' && !props.renderEmpty);
  const custom = freeText?.renderInput;
  const inputProps: AutoCompleteInputProps = {
    ...dom,
    ref: setRef,
    id,
    ...(custom ? null : { type: 'text' }),
    role: 'combobox',
    'aria-autocomplete': autofill ? 'both' : 'list',
    'aria-haspopup': hasPopup,
    'aria-expanded': showing,
    'aria-controls': showing && popupContext ? listId : undefined,
    'aria-readonly': readOnly ? true : undefined,
    'aria-required': required ? true : undefined,
    'aria-invalid': dom['aria-invalid'],
    autoComplete: 'off',
    autoCapitalize: 'none',
    spellCheck: false,
    disabled,
    readOnly,
    autoFocus,
    placeholder: multiple && !empty ? undefined : placeholder,
    value: shown,
    onChange: (event) => {
      const t = event.currentTarget.value;
      const native = event.nativeEvent as InputEvent;
      if (!composing.current && addTokens(t)) return;
      setText(t, 'keyboard', 'input');
      let nextCompletion: string | null = null;
      if (autofill && !composing.current && t && native.inputType?.startsWith('insert')) {
        // Inline completion from the first enabled match; a complete label stays, as Enter picks its option.
        const i = findLabel(t, true) >= 0 ? -1 : findLabel(t, false);
        const l = i >= 0 ? ctl.collection.label(i) : '';
        if (l.length > t.length) nextCompletion = t + l.slice(t.length);
      }
      setCompletion(nextCompletion);
      if (!composing.current) {
        if (t.length >= minSearchLength) setOpen(true, 'keyboard', 'type');
        else if (open) setOpen(false, 'keyboard', 'type');
      }
    },
    onPaste: (event) => {
      dom.onPaste?.(event as never);
      // A single-line input drops the line breaks of pasted text, so a separator that has one is applied here.
      const pasted = event.clipboardData.getData('text');
      if (event.defaultPrevented || readOnly || !tokenSeparators?.some((s) => /[\r\n]/.test(s)) || !/[\r\n]/.test(pasted)) return;
      const el = event.currentTarget;
      if (addTokens(el.value.slice(0, el.selectionStart ?? 0) + pasted.replace(/\r\n?/g, '\n') + el.value.slice(el.selectionEnd ?? 0))) event.preventDefault();
    },
    onCompositionStart: () => {
      composing.current = true;
      setHeldSearch(searchText);
    },
    onCompositionEnd: (event) => {
      composing.current = false;
      // The search runs once composition ends.
      const t = event.currentTarget.value;
      setHeldSearch(null);
      if (addTokens(t)) return;
      setTyped(t);
      if (t.length >= minSearchLength) setOpen(true, 'keyboard', 'type');
    },
    onClick: (event) => {
      dom.onClick?.(event as never);
      if (!event.defaultPrevented && openOnClick && !open && shown.length >= minSearchLength) setOpen(true, sourceOf(event), 'trigger');
    },
    onKeyDown: (event) => {
      dom.onKeyDown?.(event as never);
      onKeyDown(event);
    },
  };

  return (
    <div
      ref={rootRef}
      className={rootClass('salmon-combobox', props.classNames?.root, className)}
      style={style || props.styles?.root ? { ...props.styles?.root, ...style } : undefined}
      data-size={size ?? 'md'}
      data-full-width={fullWidth ? '' : undefined}
      data-open={open ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      data-multiple={multiple ? '' : undefined}
      data-empty={empty ? '' : undefined}
      data-custom-input={custom ? '' : undefined}
      onPointerDown={(event) => {
        // A press on the field chrome (not the input or a chip button) focuses the input. Presses in the popup
        // bubble here through the portal: they keep focus in the input too, except on a form field of the
        // popup header or footer.
        const target = event.target as HTMLElement;
        const own = rootRef.current?.contains(target) ? 'input, button' : 'input, textarea, select, [contenteditable]';
        if (!target.closest(own) && !disabled) {
          event.preventDefault();
          inputRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        // Focus left the input, a chip button or a field in the popup, for a place outside all of them.
        const next = event.relatedTarget as Node | null;
        if (next && (rootRef.current?.contains(next) || inPopup(next))) return;
        settle('keyboard');
      }}
    >
      <div ref={fieldRef} {...controlData(props)} data-fit-line={fit.line} className={partClass(controlClass('salmon-combobox-field', props), props as never, 'trigger')} style={fit.width === undefined ? partStyle(props as never, 'trigger') : { inlineSize: fit.width, ...partStyle(props as never, 'trigger') }}>
        {custom ? null : <Adornment>{startAdornment}</Adornment>}
        {valuesNode}
        {custom ? custom(inputProps) : <input {...inputProps} className={partClass('salmon-combobox-input', props as never, 'input')} style={partStyle(props as never, 'input')} />}
        {custom ? null : <Adornment end>{endAdornment}</Adornment>}
        {clearable && !custom && !disabled && !readOnly && (!empty || shown !== '') ? (
          <button
            type="button"
            tabIndex={-1}
            className="salmon-combobox-clear"
            aria-label={text.clear}
            onPointerDown={preventFocusLoss}
            onClick={(event) => {
              ctl.clear(sourceOf(event));
              setText(multiple ? '' : null, sourceOf(event), 'clear', '');
              inputRef.current?.focus({ preventScroll: true });
            }}
          >
            {icons?.clear ?? <Icon d={ICON_X} />}
          </button>
        ) : null}
        {showTrigger && icons?.trigger !== null ? (
          <button
            type="button"
            tabIndex={-1}
            className="salmon-combobox-trigger"
            aria-label={text.toggle}
            aria-expanded={open}
            aria-controls={open && popupContext ? listId : undefined}
            disabled={disabled}
            onPointerDown={preventFocusLoss}
            onClick={(event) => {
              if (readOnly) return;
              inputRef.current?.focus({ preventScroll: true });
              setOpen(!open, sourceOf(event), 'trigger');
            }}
          >
            {ctl.loading && icons?.loading !== undefined ? <Spinner icon={icons.loading} /> : (icons?.trigger ?? <Icon d={ICON_CHEVRON} />)}
          </button>
        ) : null}
      </div>
      {name !== undefined ? (
        <HiddenSelect
          name={name}
          values={!multiple && empty && creatable && typed ? [typed] : values}
          multiple={multiple}
          required={required}
          disabled={disabled}
          form={form}
          onReset={() => {
            if (freeText) return freeText.onReset();
            const same = initial.length === values.length && initial.every((v, i) => v === values[i]);
            if (!same && valueProp === undefined) setValues(initial, changeEvent<Item>('api', 'reset', values, () => ctl.itemsFor(initial)));
            const back = valueProp === undefined ? initial : values;
            if (inputValueProp === undefined) setText(defaultInputValue ?? null, 'api', 'reset', !multiple && back.length ? ctl.labelFor(back[0] as DropdownValue) : '');
          }}
          onInvalid={(event) => (event.preventDefault(), inputRef.current?.focus())}
        />
      ) : null}
      {showing && popupContext && popupModule ? (
        <popupModule.DropdownPopup
          ctl={ctl}
          base="salmon-combobox"
          anchorRef={rootRef}
          context={popupContext}
          onOutsidePress={() => setOpen(false, 'pointer', 'outside')}
          onEscape={() => {
            // Escape in a field of the popup header or footer: focus returns to the input before the popup unmounts.
            if (inPopup(inputRef.current?.ownerDocument.activeElement ?? null)) inputRef.current?.focus({ preventScroll: true });
            setOpen(false, 'keyboard', 'escape');
          }}
          onChoose={onChoose}
          labelledBy={labelledBy}
          label={label}
          body={body}
        />
      ) : null}
    </div>
  );
}
