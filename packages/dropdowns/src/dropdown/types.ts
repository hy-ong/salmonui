// Public prop types shared by Select and Combobox. Each component re-exports them under its own
// prefix (`SelectProps`, `ComboboxProps`).

import type { CSSProperties, HTMLAttributes, ReactNode, Ref, UIEvent } from 'react';
import type { FieldValidation } from '@salmonui/core/validation';
import type { FormControlProps } from '@salmonui/core/internal/field/form-control';
import type { CollectionKey } from '../internal/collection/collection.js';
import type { RemoteQuery, RemoteSource as SharedRemoteSource } from '../internal/collection/remote.js';

/** A selectable value: what `getItemValue` returns and what `value` holds. */
export type DropdownValue = CollectionKey;

/** A named operator or a predicate over the item and the raw search text. */
export type SearchOperator<Item = unknown> = 'startsWith' | 'contains' | 'endsWith' | ((item: Item, text: string) => boolean);

/** Base query merged into every remote read (filters and sort of the `@salmonui/data` query model). */
export type DropdownQuery = RemoteQuery;

/** A remote `data`: any `@salmonui/data` source (the structural `read` of `DataSource`). */
export type RemoteSource<Item> = SharedRemoteSource<Item>;

/** How a change was made. */
export type DropdownEventSource = 'pointer' | 'keyboard' | 'touch' | 'api';

export type DropdownValueChangeReason = 'select' | 'deselect' | 'clear' | 'remove' | 'add' | 'create' | 'selectAll' | 'reset';

export type DropdownOpenChangeReason = 'trigger' | 'keyboard' | 'type' | 'select' | 'escape' | 'outside' | 'tab' | 'blur';

/** Second argument of `onValueChange`: frozen, read-only. `items` is materialized on first read. */
export interface DropdownValueChangeEvent<Item> {
  readonly source: DropdownEventSource;
  readonly reason: DropdownValueChangeReason;
  readonly previousValue: readonly DropdownValue[];
  /** Items of the new value (loaded data, `selectedItems` or created items); computed on first read. */
  readonly items: readonly Item[];
}

export interface DropdownOpenChangeEvent {
  readonly source: DropdownEventSource;
  readonly reason: DropdownOpenChangeReason;
}

export interface DropdownSearchChangeEvent {
  readonly source: DropdownEventSource;
}

export interface DropdownItemRenderProps<Item> {
  readonly item: Item;
  readonly label: string;
  readonly selected: boolean;
  readonly active: boolean;
  readonly disabled: boolean;
  /** `[start, end)` offsets of the matched text in `label` (with `highlightMatches` or a search). */
  readonly matches: readonly (readonly [number, number])[];
}

export interface DropdownChipRenderProps<Item> {
  readonly item: Item;
  readonly label: string;
  readonly remove: () => void;
  readonly disabled: boolean;
}

/** `renderMoreValues` argument: the values left out of the control. `items` and `labels` are read on first access. */
export interface DropdownMoreValuesRenderProps<Item> {
  readonly count: number;
  /** The loaded items of the hidden values. */
  readonly items: readonly Item[];
  readonly labels: readonly string[];
}

/** Pure per-item props merged onto the rendered option or chip (rendered items only). */
export interface DropdownPartProps {
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly [data: `data-${string}`]: string | number | boolean | undefined;
}

export type DropdownPart = 'root' | 'trigger' | 'input' | 'value' | 'popup' | 'list' | 'option' | 'group' | 'chip' | 'search';

/** Static texts; every value has an exported default (`SELECT_DEFAULT_LOCALE_TEXT`). */
export interface DropdownLocaleText {
  readonly noResults: string;
  readonly noData: string;
  readonly loading: string;
  readonly loadError: string;
  readonly retry: string;
  readonly selectAll: string;
  readonly deselectAll: string;
  readonly clear: string;
  readonly removeValue: (label: string) => string;
  readonly selectedCount: (count: number, plural: Intl.LDMLPluralRule) => string;
  readonly moreValues: (count: number) => string;
  readonly resultCount: (count: number, plural: Intl.LDMLPluralRule) => string;
  readonly limitReached: (max: number) => string;
  readonly search: string;
  readonly close: string;
  readonly toggle: string;
  readonly selectedValues: string;
  readonly create: (text: string) => string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly select?: Partial<DropdownLocaleText> | undefined;
    readonly combobox?: Partial<DropdownLocaleText> | undefined;
  }
}

/** A group written in `data`: its heading and its items. */
export interface DropdownItemGroup<Item> {
  readonly label: string;
  readonly options: readonly Item[];
}

/** Where the popup opens; it flips to the other side when there is no room. */
export type DropdownPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';

export type DropdownVariant = 'outlined' | 'filled' | 'borderless' | 'underlined';

/** Replacements of the built-in icons (decorative: each keeps its button's label). */
export interface DropdownIcons {
  /** The chevron of the trigger; `null` removes it. */
  readonly trigger?: ReactNode;
  /** The clear button. */
  readonly clear?: ReactNode;
  /** The remove button of a chip. */
  readonly remove?: ReactNode;
  /** The mark of a selected option (`indicator="check"`). */
  readonly selected?: ReactNode;
  /** The spinner. */
  readonly loading?: ReactNode;
}

/** Look of the control and placement of the popup, shared by every dropdown with a trigger. */
export interface DropdownControlProps {
  /** Default `'bottom-start'`. */
  readonly placement?: DropdownPlacement | undefined;
  /** `true`: the popup is as wide as the trigger; a number: that many px, never narrower than the trigger. Default `false`: at least as wide, growing with its content. */
  readonly matchTriggerWidth?: boolean | number | undefined;
  /** Scroll events of the popup list. */
  readonly onPopupScroll?: ((event: UIEvent<HTMLElement>) => void) | undefined;
  /** The list was scrolled to its end; once per list length, so it can append the next page to `data`. */
  readonly onScrollToEnd?: (() => void) | undefined;
  /** Content before the value. */
  readonly startAdornment?: ReactNode;
  /** Content after the value, before the clear button and the chevron. */
  readonly endAdornment?: ReactNode;
  readonly icons?: DropdownIcons | undefined;
  /** Default `'outlined'`. */
  readonly variant?: DropdownVariant | undefined;
  /** Marks the control with the warning color; `invalid` wins. */
  readonly warning?: boolean | undefined;
}

/** Props shared by `Select` and `Combobox`. */
export interface DropdownCommonProps<Item> extends DropdownControlProps {
  /** Items (objects or primitives), groups of items (`{ label, options }`) after any ungrouped ones, or an `@salmonui/data` source. */
  readonly data: readonly (Item | DropdownItemGroup<Item>)[] | RemoteSource<Item>;
  readonly getItemValue?: (item: Item) => DropdownValue;
  readonly getItemLabel?: (item: Item) => string;
  readonly getItemGroup?: (item: Item) => string | null | undefined;
  readonly getItemIcon?: (item: Item) => ReactNode;
  readonly isItemDisabled?: (item: Item) => boolean;
  /** Items of the current value that are not in loaded `data` (remote data, server labels). */
  readonly selectedItems?: readonly Item[];

  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: DropdownOpenChangeEvent) => void;

  readonly searchOperator?: SearchOperator<Item>;
  /** Order of the matches of a local search (an `Array.sort` comparator); default data order. Groups stay together. */
  readonly searchSort?: ((a: Item, b: Item, text: string) => number) | undefined;
  /** Case-sensitive search. Default `false`. */
  readonly matchCase?: boolean;
  /** Diacritics-insensitive search. Default `false`. */
  readonly ignoreAccents?: boolean;
  /** Remote search delay in ms (local data filters on every keystroke). Default 300. */
  readonly debounce?: number;
  readonly minSearchLength?: number;
  readonly maxResults?: number;
  /** Fields searched by a remote source (`query.search.columnIds`); default every field. */
  readonly searchFields?: readonly string[];
  /** Base query merged into every remote read. */
  readonly query?: DropdownQuery;

  /** Windowed list; `true` by default above 100 items. */
  readonly virtualization?: boolean;
  /** Popup height in items. Default 8. */
  readonly maxVisibleItems?: number;
  /** `'popover'` (default) anchors the popup; `'sheet'` is a full-screen dialog; `'auto'` picks the sheet on coarse-pointer phones at open time. */
  readonly popupMode?: 'popover' | 'sheet' | 'auto';

  readonly clearable?: boolean;
  readonly placeholder?: string;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly name?: string;
  readonly required?: boolean;
  readonly form?: string;
  readonly id?: string;
  readonly autoFocus?: boolean;

  readonly indicator?: 'check' | 'checkbox';
  readonly showSelectAll?: boolean;
  readonly maxSelected?: number;
  readonly groupSelection?: boolean;
  readonly hideSelected?: boolean;
  readonly closeOnSelect?: boolean;
  /** Values shown before "+N"; `'responsive'` shows as many as fit on one line. */
  readonly maxVisibleValues?: number | 'responsive';
  /** Separator of `valueDisplay="text"`; default `Intl.ListFormat` of `locale`. */
  readonly valueSeparator?: string;
  /** BCP 47 locale for list and plural formatting. Default `'en-US'` (identical on server and client). */
  readonly locale?: string;

  readonly renderItem?: (props: DropdownItemRenderProps<Item>) => ReactNode;
  readonly renderValue?: (props: { readonly items: readonly Item[]; readonly labels: readonly string[] }) => ReactNode;
  readonly renderChip?: (props: DropdownChipRenderProps<Item>) => ReactNode;
  /** Replaces "+N" (`localeText.moreValues`) of `maxVisibleValues`. */
  readonly renderMoreValues?: ((props: DropdownMoreValuesRenderProps<Item>) => ReactNode) | undefined;
  readonly renderGroupHeader?: (props: { readonly group: string }) => ReactNode;
  readonly renderEmpty?: (props: { readonly reason: 'noData' | 'noMatch' }) => ReactNode;
  readonly renderError?: (props: { readonly error: unknown; readonly retry: () => void }) => ReactNode;
  readonly renderLoading?: () => ReactNode;
  readonly popupHeader?: ReactNode;
  readonly popupFooter?: ReactNode;
  readonly getItemProps?: (item: Item) => DropdownPartProps | undefined;
  readonly getChipProps?: (item: Item) => DropdownPartProps | undefined;
  /** Marks the matched characters with `<mark>`. With a function `searchOperator` the first occurrence of the search text is marked (as `'contains'`). */
  readonly highlightMatches?: boolean;

  /** Forces the loading state (set automatically while a remote read is pending). */
  readonly loading?: boolean;
  readonly onLoadError?: (error: unknown) => void;

  /** Control size: `'sm'` 24px, `'md'` 32px (default), `'lg'` 40px tall. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  /** Fills the inline size of the container (`data-full-width` on the root and on the field around it). Default `false`. */
  readonly fullWidth?: boolean | undefined;
  readonly localeText?: Partial<DropdownLocaleText>;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly classNames?: Partial<Record<DropdownPart, string>>;
  readonly styles?: Partial<Record<DropdownPart, CSSProperties>>;
}

/**
 * Field parts of `Select` and `Combobox` (the `TextField` names): a visible
 * label, a description and an error message around the control, wired with
 * `aria-labelledby` / `aria-describedby` / `aria-errormessage`. Without any
 * of them the markup is the bare control.
 */
export interface DropdownFieldProps extends FormControlProps {
  /** Visible label above the control; names it through `aria-labelledby` (an explicit `aria-labelledby` prop wins). */
  readonly label?: ReactNode;
  /** Help text below the control, referenced by `aria-describedby`. */
  readonly description?: ReactNode;
  /** Error text below the control, shown while `invalid`. */
  readonly errorMessage?: ReactNode;
  /** Marks the control invalid: `aria-invalid`, `data-invalid` and the visible `errorMessage`. */
  readonly invalid?: boolean | undefined;
  /**
   * Rules in the `TextField` vocabulary (`required`, `validate`, ...), run by
   * the enclosing `Form` on the selected value (`null` or an empty array is
   * empty): errors show below the control like a TextField's, and a submit
   * validates and focuses it with the other fields. `required` marks the
   * control required. Outside a `Form` the rules do not run. Server errors
   * (`Form validationErrors`) for its `name` show with or without
   * `validation`, until the value changes (inside a `Field`, the Field shows
   * them).
   */
  readonly validation?: FieldValidation | undefined;
}

/** DOM props forwarded to the focusable element. */
export type DropdownDomProps = Omit<HTMLAttributes<HTMLElement>, 'defaultValue' | 'onChange' | 'children' | 'className' | 'style' | 'id' | 'role' | 'placeholder' | 'autoFocus'>;

export type DropdownRef = Ref<HTMLElement>;
