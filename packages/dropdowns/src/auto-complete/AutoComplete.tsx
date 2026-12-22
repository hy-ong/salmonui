'use client';

// AutoComplete: a text field with suggestions. The value is the text of the
// input; the Combobox control runs in its free-text mode (`FreeText`), so
// typed text is never matched against the items, created or reverted.

import type { ComponentType, ReactNode, Ref } from 'react';
import { DEV } from '@salmonui/core/internal/dev';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { Combobox, type AutoCompleteInputProps, type ComboboxSingleProps, type FreeText } from '../combobox/Combobox.js';
import { TEXT_CONTROL } from '@salmonui/core/internal/field/form-control';
import { FieldParts } from '../dropdown/field.js';
import type { DropdownCommonProps, DropdownDomProps, DropdownEventSource, DropdownFieldProps } from '../dropdown/types.js';
import { defaultItemValue } from '../internal/collection/collection.js';

export interface AutoCompleteValueChangeEvent<Item> {
  readonly source: DropdownEventSource;
  /** `'input'`: typed; `'select'`: a suggestion was picked; `'clear'`: the clear button or Escape; `'reset'`: the form was reset. */
  readonly reason: 'input' | 'select' | 'clear' | 'reset';
  /** The picked item (`'select'`). */
  readonly item?: Item | undefined;
}

/** No labels to look up: the value is the text, so a remote source gets no read for it. */
const NO_ITEMS: readonly never[] = Object.freeze([]);

type OmittedProps = 'selectedItems' | 'popupMode' | 'indicator' | 'showSelectAll' | 'maxSelected' | 'groupSelection' | 'hideSelected' | 'maxVisibleValues' | 'valueSeparator' | 'renderValue' | 'renderChip' | 'getChipProps';

export interface AutoCompleteProps<Item = unknown> extends Omit<DropdownCommonProps<Item>, OmittedProps>, DropdownFieldProps, DropdownDomProps {
  /** The text of the input. */
  readonly value?: string | undefined;
  readonly defaultValue?: string | undefined;
  readonly onValueChange?: ((value: string, event: AutoCompleteValueChangeEvent<Item>) => void) | undefined;
  /** The first suggestion becomes active, so Enter picks it. Default `true`. */
  readonly autoHighlight?: boolean | undefined;
  /** Arrow keys show the active suggestion in the input; it becomes the value when picked. Default `false`. */
  readonly backfill?: boolean | undefined;
  /** A click in the input opens the suggestions. Default `true`. */
  readonly openOnClick?: boolean | undefined;
  /** Renders another input (a `<textarea>`, a search field) with the given props, `ref` included; it brings its own frame, adornments and clear button. */
  readonly renderInput?: ((props: AutoCompleteInputProps) => ReactNode) | undefined;
  /** The input. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

function AutoCompleteControl<Item>(props: AutoCompleteProps<Item>): ReactNode {
  const { value: valueProp, defaultValue = '', onValueChange, backfill = false, renderInput, autoHighlight = true, searchOperator = 'contains', clearable = false, ...rest } = props;
  const [value, setValue] = useControllableState<string, [AutoCompleteValueChangeEvent<Item>]>(valueProp, defaultValue, onValueChange, DEV ? 'AutoComplete value' : undefined);
  const valueOf = (rest.getItemValue ?? defaultItemValue) as (item: Item) => string | number;
  const change = (next: string, source: DropdownEventSource, reason: AutoCompleteValueChangeEvent<Item>['reason'], item?: Item): void => {
    if (next !== value || reason === 'select') setValue(next, Object.freeze({ source, reason, item }));
  };
  const freeText: FreeText = {
    backfill,
    renderInput,
    onReset: () => change(defaultValue, 'api', 'reset'),
  };
  return (
    <Combobox<Item>
      {...(rest as ComboboxSingleProps<Item>)}
      freeText={freeText}
      searchOperator={searchOperator}
      autoHighlight={autoHighlight}
      clearable={clearable}
      showTrigger={false}
      selectedItems={NO_ITEMS}
      value={value === '' ? null : value}
      onValueChange={(_next, event) => {
        const item = event.items[0];
        if (event.reason === 'select' && item !== undefined) change(String(valueOf(item)), event.source, 'select', item);
      }}
      inputValue={value}
      onInputChange={(text, event) => {
        if (event.reason === 'input') change(text, event.source, 'input');
        else if (event.reason === 'clear' || event.reason === 'escape') change(text, event.source, 'clear');
      }}
    />
  );
}

/** A text field with suggestions: any text is a value, and picking a suggestion fills in its value. */
export function AutoComplete<Item = unknown>(props: AutoCompleteProps<Item>): ReactNode {
  return <FieldParts {...props} spec={TEXT_CONTROL} control={AutoCompleteControl as ComponentType<AutoCompleteProps<Item>>} />;
}
