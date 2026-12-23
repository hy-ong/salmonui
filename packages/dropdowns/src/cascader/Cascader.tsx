'use client';

// Cascader: the APG select-only combobox of `Select` with a popup that opens
// one column per level (`aria-haspopup="tree"`). The trigger, value display
// and form element are the shared dropdown modules (dropdown/core); the state
// is `use-cascader.ts`. DOM focus stays on the trigger (or the popup search
// field) and the active treeitem is `aria-activedescendant`. The popup, its
// columns and its keyboard are a lazy chunk loaded after mount.

import { use, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { Adornment, controlClass, controlData, HiddenSelect, Icon, ICON_CHEVRON, ICON_X, isImeKey, joinLabels, preventFocusLoss, resolvePopupContext, rootClass, sourceOf, useFitCount, type PopupContext } from '../dropdown/core.js';
import type { DropdownEventSource, DropdownOpenChangeEvent, DropdownOpenChangeReason } from '../dropdown/types.js';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useLocale } from '@salmonui/core/internal/locale';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import type { CascaderResults } from './popup.js';
import type { CascaderPart, CascaderPath, CascaderPathProps, CascaderProps } from './types.js';
import { pathKey, useCascader, type CascaderModel } from './use-cascader.js';

/** Chips rendered of a multiple value unless `maxVisibleValues` says otherwise. */
const MAX_SHOWN = 100;

type PopupModule = typeof import('./popup.js');

function usePopupModule(): PopupModule | null {
  const [module, setModule] = useState<PopupModule | null>(null);
  useEffect(() => {
    let live = true;
    void import('./popup.js').then((m) => live && setModule(m));
    return () => {
      live = false;
    };
  }, []);
  return module;
}

const partClass = (base: string, classNames: Partial<Record<CascaderPart, string>> | undefined, part: CascaderPart): string => {
  const extra = classNames?.[part];
  return extra ? `${base} ${extra}` : base;
};

/** Whether a press at `x`, `y` hits `el`, whose target is at least 24px. */
const hits = (el: Element, x: number, y: number): boolean => {
  const r = el.getBoundingClientRect();
  return Math.abs(x - (r.left + r.right) / 2) <= Math.max(24, r.width) / 2 && Math.abs(y - (r.top + r.bottom) / 2) <= Math.max(24, r.height) / 2;
};

/** The control without the field parts; `ref` receives the trigger `<button role="combobox">`. */
export function Cascader<Item = unknown>(props: CascaderProps<Item>): ReactNode {
  const {
    data: _data,
    getItemValue: _getItemValue,
    getItemLabel: _getItemLabel,
    getChildren: _getChildren,
    isItemDisabled: _isItemDisabled,
    getItemIcon: _getItemIcon,
    hasChildren: _hasChildren,
    loadChildren: _loadChildren,
    onLoadError: _onLoadError,
    changeOnSelect: _changeOnSelect,
    expandOn: _expandOn,
    checkedStrategy: _checkedStrategy,
    checkPropagation: _checkPropagation,
    maxSelected: _maxSelected,
    maxVisibleItems: _maxVisibleItems,
    multiple: _multiple,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    renderItem: _renderItem,
    renderExpandIcon: _renderExpandIcon,
    renderEmpty: _renderEmpty,
    renderError: _renderError,
    renderLoading: _renderLoading,
    open: openProp,
    defaultOpen,
    onOpenChange,
    popupMode = 'popover',
    renderValue,
    renderPath,
    renderMoreValues,
    pathSeparator = ' / ',
    valueDisplay = 'chips',
    maxVisibleValues,
    searchable = false,
    searchPlaceholder,
    searchOperator: _searchOperator,
    searchSort: _searchSort,
    matchCase: _matchCase,
    ignoreAccents: _ignoreAccents,
    maxResults: _maxResults,
    onSearchChange,
    highlightMatches: _highlightMatches,
    popupHeader: _popupHeader,
    popupFooter: _popupFooter,
    clearable = true,
    placeholder,
    disabled = false,
    readOnly = false,
    name,
    required,
    form,
    id,
    autoFocus,
    size,
    fullWidth,
    placement: _placement,
    matchTriggerWidth: _matchTriggerWidth,
    onPopupScroll: _onPopupScroll,
    onScrollToEnd: _onScrollToEnd,
    startAdornment,
    endAdornment,
    icons,
    variant: _variant,
    warning: _warning,
    locale: ownLocale,
    localeText: _localeText,
    className,
    style,
    classNames,
    styles,
    ref,
    ...dom
  } = props;
  const locale = useLocale(ownLocale) ?? 'en-US';
  const reactId = useId();
  const listId = `${reactId}-tree`;
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const treeRef = useRef<HTMLDivElement | null>(null);
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const [results] = useState<CascaderResults>(() => ({ current: null }));

  const [open, setOpenState] = useControllableState<boolean, [DropdownOpenChangeEvent]>(openProp, false, onOpenChange, 'Cascader open');
  const [popupContext, setPopupContext] = useState<PopupContext | null>(null);
  const config = use(ConfigContext);
  const popupModule = usePopupModule();
  const [search, setSearch] = useState('');

  const clearSearch = (source: DropdownEventSource): void => {
    setSearch('');
    onSearchChange?.('', Object.freeze({ source }));
  };

  const setOpen = (next: boolean, source: DropdownEventSource, reason: DropdownOpenChangeReason): void => {
    if (next === open) return;
    if (next) {
      if (disabled || readOnly) return;
      if (rootRef.current) setPopupContext(resolvePopupContext(popupMode, rootRef.current, config));
      model.revealValue();
    } else {
      if (search) clearSearch(source);
      // Focus returns to the trigger when it was inside the popup (or lost); an Escape pressed on
      // another control (one that set a controlled `open`) leaves focus there.
      const doc = triggerRef.current?.ownerDocument;
      const active = doc?.activeElement;
      if (doc && active !== triggerRef.current && (active === searchRef.current || reason !== 'outside') && (active === doc.body || !!active?.closest('.salmon-dropdown-popup'))) triggerRef.current?.focus({ preventScroll: true });
    }
    setOpenState(next, Object.freeze({ source, reason }));
  };

  const model: CascaderModel<Item> = useCascader<Item>(props, { listId, shown: open, close: (source, reason) => setOpen(false, source, reason) });
  const { store, view, text, multiple, values } = model;
  const empty = values.length === 0;

  // defaultOpen applies after hydration, so server and client markup match.
  useEffect(() => {
    if (defaultOpen && openProp === undefined) setOpenState(true, Object.freeze({ source: 'api', reason: 'trigger' }));
    // Read once at mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useLayoutEffect(() => {
    if (open && !popupContext && rootRef.current) setPopupContext(resolvePopupContext(popupMode, rootRef.current, config));
  }, [open, popupContext, popupMode]);

  // On open: reveal the value (again, for a controlled `open`) and focus the search field; on close the columns reset.
  const sheet = popupContext?.mode === 'sheet';
  const showSearch = searchable || sheet;
  const wasOpen = useRef(false);
  useLayoutEffect(() => {
    if (open && popupContext && popupModule && !wasOpen.current) {
      wasOpen.current = true;
      model.revealValue();
      if (showSearch) (searchRef.current ?? triggerRef.current)?.focus({ preventScroll: true });
    } else if (!open && wasOpen.current) {
      wasOpen.current = false;
      model.collapse();
    }
  });

  // aria-activedescendant follows the active row without re-rendering the Cascader.
  useEffect(() => {
    if (!open || !popupContext || !popupModule) return;
    let last: string | null = null;
    const sync = (): void => {
      const el = showSearch ? searchRef.current : triggerRef.current;
      if (!el) return;
      const { active } = view.getState();
      const node = active === null ? -1 : store.nodeOf(active);
      const next = node < 0 ? null : `${listId}-${node}`;
      if (next === last) return;
      last = next;
      if (next === null) el.removeAttribute('aria-activedescendant');
      else el.setAttribute('aria-activedescendant', next);
    };
    sync();
    const offStore = store.subscribe(sync);
    const offView = view.subscribe(sync);
    const trigger = triggerRef.current;
    return () => {
      offStore();
      offView();
      trigger?.removeAttribute('aria-activedescendant');
    };
  }, [open, popupContext, popupModule, store, view, showSearch, listId]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>, inSearch: boolean): void => {
    if (event.defaultPrevented || isImeKey(event) || disabled) return;
    let handled = true;
    if (!open) {
      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowUp':
        case 'Enter':
        case ' ':
          if (readOnly) return;
          setOpen(true, 'keyboard', 'keyboard');
          break;
        case 'Backspace':
        case 'Delete':
          if (!clearable || readOnly || empty) return;
          model.clear('keyboard');
          break;
        default:
          handled = false;
      }
    } else if (popupContext && popupModule) {
      handled = popupModule.onPopupKey(model as unknown as CascaderModel<unknown>, event, { rtl: popupContext.rtl, inSearch, searchText: search, results, clearSearch });
    } else handled = false;
    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const setRef = useMergedRef(ref, triggerRef);

  // --- value display -------------------------------------------------------------
  const pathProps = (path: CascaderPath): CascaderPathProps<Item> => ({ items: model.itemsOf(path), labels: model.labelsOf(path) });
  const pathText = (path: CascaderPath): ReactNode => (renderPath ? renderPath(pathProps(path)) : model.labelsOf(path).join(pathSeparator));
  const chips = multiple && valueDisplay === 'chips' && !empty && !renderValue;
  const moreText = (hidden: readonly CascaderPath[]): ReactNode => (renderMoreValues ? renderMoreValues({ count: hidden.length, paths: hidden.map(pathProps) }) : text.moreValues(hidden.length));
  const responsive = chips && maxVisibleValues === 'responsive';
  const fit = useFitCount(valueRef, values.length, responsive ? `${size ?? 'md'}|${disabled || readOnly}|${values.map((path) => model.labelsOf(path).join(pathSeparator)).join('|')}` : '', responsive);
  let display: ReactNode;
  if (empty) display = placeholder !== undefined ? <span className="salmon-cascader-placeholder" aria-hidden="true">{placeholder}</span> : null;
  else if (!multiple) {
    const path = values[0] as CascaderPath;
    display = renderValue ? renderValue({ items: model.itemsOf(path), labels: model.labelsOf(path) }) : model.labelsOf(path).join(pathSeparator);
  } else if (valueDisplay === 'count') display = text.selectedCount(values.length, new Intl.PluralRules(locale).select(values.length));
  else {
    const max = typeof maxVisibleValues === 'number' ? maxVisibleValues : MAX_SHOWN;
    const shown = values.slice(0, responsive ? fit.count : max);
    const rest = values.length - shown.length;
    if (chips) {
      display = (
        <>
          {shown.map((path, i) => (
            <span key={pathKey(path)} className={partClass('salmon-cascader-chip', classNames, 'chip')} style={styles?.chip} data-fit={responsive ? '' : undefined}>
              <span className="salmon-cascader-chip-label">{pathText(path)}</span>
              {model.canRemove(path) ? (
                // Not a button: it sits in the trigger, whose click handler removes the path.
                <span className="salmon-cascader-chip-remove" data-remove={i} aria-hidden="true">
                  {icons?.remove ?? <Icon d={ICON_X} size={14} />}
                </span>
              ) : null}
            </span>
          ))}
          {rest > 0 || (responsive && fit.measuring) ? (
            <span className="salmon-cascader-more" data-fit-more={responsive ? '' : undefined}>
              {moreText(rest > 0 ? values.slice(shown.length) : values)}
            </span>
          ) : null}
        </>
      );
    } else {
      const more = rest > 0 ? moreText(values.slice(shown.length)) : null;
      const join = more === null ? '' : ' ';
      display = renderPath || renderMoreValues ? (
        <>
          {shown.map((path, i) => (
            <span key={pathKey(path)}>
              {i > 0 ? ', ' : null}
              {pathText(path)}
            </span>
          ))}
          {join}
          {more}
        </>
      ) : (
        `${joinLabels(shown.map((path) => model.labelsOf(path).join(pathSeparator)), undefined, locale)}${join}${(more as string | null) ?? ''}`
      );
    }
  }

  const label = dom['aria-label'] as string | undefined;
  const labelledBy = dom['aria-labelledby'] as string | undefined;
  const sheetTitle = label ?? placeholder ?? text.search;
  const searchInput = showSearch ? (
    <div className="salmon-cascader-search">
      <input
        ref={searchRef}
        type="text"
        role="combobox"
        aria-expanded={true}
        aria-controls={listId}
        aria-haspopup="tree"
        aria-autocomplete="list"
        aria-label={text.search}
        autoComplete="off"
        spellCheck={false}
        className={partClass('salmon-cascader-search-input', classNames, 'search')}
        style={styles?.search}
        placeholder={searchPlaceholder}
        value={search}
        onChange={(event) => {
          const t = event.currentTarget.value;
          setSearch(t);
          onSearchChange?.(t, Object.freeze({ source: 'keyboard' }));
        }}
        onKeyDown={(event) => onKeyDown(event, true)}
      />
    </div>
  ) : null;

  const dataAttrs = {
    'data-size': size ?? 'md',
    'data-full-width': fullWidth ? '' : undefined,
    'data-open': open ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    'data-readonly': readOnly ? '' : undefined,
    'data-multiple': multiple ? '' : undefined,
    'data-empty': empty ? '' : undefined,
    'data-value-display': multiple ? valueDisplay : undefined,
    'data-responsive': responsive ? '' : undefined,
  };
  return (
    <div ref={rootRef} className={rootClass('salmon-cascader', classNames?.root, className)} style={style || styles?.root ? { ...styles?.root, ...style } : undefined} {...dataAttrs}>
      <button
        {...dom}
        ref={setRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup={sheet ? 'dialog' : 'tree'}
        aria-expanded={open}
        aria-controls={open && popupContext ? listId : undefined}
        aria-readonly={readOnly ? true : undefined}
        aria-required={required ? true : undefined}
        aria-invalid={dom['aria-invalid']}
        disabled={disabled}
        autoFocus={autoFocus}
        {...controlData(props)}
        data-salmon-control=""
        className={partClass(controlClass('salmon-cascader-trigger', props), classNames, 'trigger')}
        style={styles?.trigger}
        onClick={(event) => {
          dom.onClick?.(event as never);
          if (event.defaultPrevented || readOnly) return;
          // Keyboard clicks are handled in keydown.
          if (event.detail === 0) return;
          // The press point decides, not the target: some browsers report the button for a press on its content.
          const remove = chips ? Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[data-remove]')).find((el) => hits(el, event.clientX, event.clientY)) : undefined;
          if (remove) {
            model.remove(values[Number(remove.dataset.remove)] as CascaderPath, sourceOf(event));
            return;
          }
          setOpen(!open, sourceOf(event), 'trigger');
        }}
        onKeyDown={(event) => {
          dom.onKeyDown?.(event as never);
          onKeyDown(event, false);
        }}
        onBlur={(event) => {
          dom.onBlur?.(event as never);
          const next = event.relatedTarget as Node | null;
          if (open && next && !rootRef.current?.contains(next) && !treeRef.current?.closest('.salmon-dropdown-popup')?.contains(next)) setOpen(false, 'keyboard', 'blur');
        }}
      >
        <Adornment>{startAdornment}</Adornment>
        <span ref={valueRef} data-fit-line={fit.line} className={partClass('salmon-cascader-value', classNames, 'value')} style={fit.width === undefined ? styles?.value : { inlineSize: fit.width, ...styles?.value }}>
          {display}
        </span>
        <Adornment end>{endAdornment}</Adornment>
        {icons?.trigger !== null ? (
          <span className="salmon-cascader-chevron" aria-hidden="true">
            {icons?.trigger ?? <Icon d={ICON_CHEVRON} />}
          </span>
        ) : null}
      </button>
      {clearable && !empty && !disabled && !readOnly ? (
        <button type="button" tabIndex={-1} className="salmon-cascader-clear" aria-label={text.clear} onPointerDown={preventFocusLoss} onClick={(event) => model.clear(sourceOf(event))}>
          {icons?.clear ?? <Icon d={ICON_X} />}
        </button>
      ) : null}
      {name !== undefined ? (
        <HiddenSelect
          name={name}
          values={values.map(pathKey)}
          multiple={multiple}
          required={required}
          disabled={disabled}
          form={form}
          onReset={() => model.reset()}
          onInvalid={(event) => (event.preventDefault(), triggerRef.current?.focus())}
        />
      ) : null}
      {open && popupContext && popupModule ? (
        <popupModule.CascaderPopup
          model={model as unknown as CascaderModel<unknown>}
          props={props as unknown as CascaderProps<unknown>}
          context={popupContext}
          anchorRef={rootRef}
          treeRef={treeRef}
          results={results}
          searchText={showSearch ? search : ''}
          onOutsidePress={() => setOpen(false, 'pointer', 'outside')}
          onEscape={() => setOpen(false, 'keyboard', 'escape')}
          search={
            sheet ? (
              <>
                <div className="salmon-dropdown-sheet-header">
                  <span className="salmon-dropdown-sheet-title">{sheetTitle}</span>
                  <button type="button" className="salmon-dropdown-sheet-close" aria-label={text.close} onPointerDown={preventFocusLoss} onClick={() => setOpen(false, 'pointer', 'escape')}>
                    <Icon d={ICON_X} />
                  </button>
                </div>
                {searchInput}
              </>
            ) : (
              searchInput
            )
          }
          sheetTitle={sheetTitle}
          labelledBy={labelledBy}
          label={label}
        />
      ) : null}
    </div>
  );
}
