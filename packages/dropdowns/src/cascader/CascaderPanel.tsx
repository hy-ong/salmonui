'use client';

// CascaderPanel: the Cascader columns inline, without trigger, search or
// popup. The `role="tree"` root holds DOM focus and `aria-activedescendant`;
// the server renders the columns of the value.

import { useId, type ReactNode } from 'react';
import { isImeKey } from '../dropdown/core.js';
import { isRtl } from '@salmonui/core/internal/position';
import { cascaderClass, CascaderColumns, onColumnsKey } from './columns.js';
import type { CascaderPanelProps } from './types.js';
import { useCascader, type CascaderModel } from './use-cascader.js';

const noop = (): void => {};

/** Inline cascading columns; `ref` receives the `role="tree"` root. */
export function CascaderPanel<Item = unknown>(props: CascaderPanelProps<Item>): ReactNode {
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
    disabled = false,
    readOnly: _readOnly,
    locale: _locale,
    localeText: _localeText,
    classNames,
    styles: _styles,
    className,
    style,
    id,
    ref,
    onKeyDown,
    onFocus,
    onBlur,
    ...dom
  } = props;
  const reactId = useId();
  const model = useCascader<Item>(props, { listId: id ?? `${reactId}-tree`, shown: true, close: noop });
  const columnsModel = model as unknown as CascaderModel<unknown>;
  return (
    <CascaderColumns
      model={columnsModel}
      rootRef={ref}
      ownsFocus
      columnClass={classNames?.column}
      itemClass={classNames?.item}
      rootProps={{
        ...dom,
        tabIndex: disabled ? -1 : 0,
        'aria-disabled': disabled || undefined,
        'data-disabled': disabled ? '' : undefined,
        className: cascaderClass(cascaderClass('salmon-cascader-columns salmon-cascader-panel', classNames?.columns), className),
        style: { ...props.styles?.columns, ...style },
        onKeyDown(event) {
          onKeyDown?.(event);
          if (event.defaultPrevented || disabled || isImeKey(event) || event.target !== event.currentTarget) return;
          if (onColumnsKey(columnsModel, event, isRtl(event.currentTarget), false)) {
            event.preventDefault();
            event.stopPropagation();
          }
        },
        onFocus(event) {
          onFocus?.(event);
          model.focusDefault();
        },
        onBlur(event) {
          onBlur?.(event);
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) model.view.set({ active: null, enter: null });
        },
      }}
    />
  );
}
