// Public prop types of Cascader and CascaderPanel. The names follow TreeSelect
// where the meaning is the same; a value is the path of item values from the
// top level to the chosen item.

import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import type { DropdownControlProps, DropdownDomProps, DropdownEventSource, DropdownFieldProps, DropdownIcons, DropdownOpenChangeEvent, DropdownValueChangeReason } from '../dropdown/types.js';
import type { CheckedStrategy } from '../internal/checked-strategy.js';
import type { CascaderLocaleText } from './locale.js';

/** The values of the items from the top level down to one item. */
export type CascaderPath = readonly (string | number)[];

/** `'parent'`: a fully checked branch as its topmost node; `'child'`: checked nodes without children; `'all'`: every checked node. */
export type CascaderCheckedStrategy = CheckedStrategy;

export type CascaderPart = 'root' | 'trigger' | 'value' | 'chip' | 'popup' | 'columns' | 'column' | 'item' | 'search';

/** Second argument of `onValueChange`: frozen, read-only. `items` is materialized on first read. */
export interface CascaderValueChangeEvent<Items> {
  readonly source: DropdownEventSource;
  readonly reason: DropdownValueChangeReason;
  /** The paths selected before the change (one or none for a single Cascader). */
  readonly previousValue: readonly CascaderPath[];
  /** The items along the new path; with `multiple`, one such list per path. Items that are not loaded are left out. */
  readonly items: Items;
}

export interface CascaderItemRenderProps<Item> {
  readonly item: Item;
  readonly label: string;
  /** 1 for the first column. */
  readonly level: number;
  readonly selected: boolean;
  /** `true`, `false` or `'mixed'` with `multiple`. */
  readonly checked: boolean | 'mixed';
  readonly expanded: boolean;
  readonly active: boolean;
  readonly disabled: boolean;
}

export interface CascaderPathProps<Item> {
  /** The items along the path (loaded ones). */
  readonly items: readonly Item[];
  /** One text per level; a level that is not loaded shows its value. */
  readonly labels: readonly string[];
}

/** `renderMoreValues` argument. */
export interface CascaderMoreValuesRenderProps<Item> {
  readonly count: number;
  readonly paths: readonly CascaderPathProps<Item>[];
}

/** Data, selection behaviour and item templates, shared by `Cascader` and `CascaderPanel`. */
export interface CascaderDataProps<Item> {
  /** Nested items. */
  readonly data: readonly Item[];
  /** Default: `item.value`, or `item.id` when there is no `value` field. Unique among siblings. */
  readonly getItemValue?: (item: Item) => string | number;
  /** Default: `item.label`, else `item.text`, else the value. */
  readonly getItemLabel?: (item: Item) => string;
  /** Default `item.children`. */
  readonly getChildren?: (item: Item) => readonly Item[] | null | undefined;
  /** Default: `item.disabled === true`. A disabled parent disables its subtree. */
  readonly isItemDisabled?: (item: Item) => boolean;
  readonly getItemIcon?: (item: Item) => ReactNode;
  /** Shows an expand arrow before the children are known; expanding then calls `loadChildren`. */
  readonly hasChildren?: (item: Item) => boolean;
  /** Load on demand: the children of `item` (aborted through `signal` when stale). */
  readonly loadChildren?: (item: Item, options: { readonly signal: AbortSignal; readonly path: CascaderPath }) => Promise<readonly Item[]>;
  readonly onLoadError?: (error: unknown, item: Item) => void;

  /** Any level can be chosen, not only leaves. Default `false`. */
  readonly changeOnSelect?: boolean;
  /** What opens the next column. Default `'click'`. */
  readonly expandOn?: 'click' | 'hover';
  /** How a multiple value summarizes checked branches. Default `'parent'`. */
  readonly checkedStrategy?: CascaderCheckedStrategy;
  /** Checks of a parent and its descendants follow each other (default `'cascade'`). */
  readonly checkPropagation?: 'cascade' | 'none';
  /** Most paths a multiple value holds; a check that would exceed it changes nothing. */
  readonly maxSelected?: number;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  /** Column height in rows. Default 8. */
  readonly maxVisibleItems?: number;
  readonly locale?: string;
  readonly localeText?: Partial<CascaderLocaleText>;

  readonly renderItem?: (props: CascaderItemRenderProps<Item>) => ReactNode;
  readonly renderExpandIcon?: (props: { readonly item: Item; readonly expanded: boolean }) => ReactNode;
  readonly renderEmpty?: (props: { readonly reason: 'noData' | 'noMatch' }) => ReactNode;
  readonly renderError?: (props: { readonly error: unknown; readonly item: Item; readonly retry: () => void }) => ReactNode;
  readonly renderLoading?: (props: { readonly item: Item }) => ReactNode;
}

export interface CascaderSingleValueProps<Item> {
  readonly multiple?: false;
  readonly value?: CascaderPath | null;
  readonly defaultValue?: CascaderPath | null;
  readonly onValueChange?: (value: CascaderPath | null, event: CascaderValueChangeEvent<readonly Item[]>) => void;
}

export interface CascaderMultipleValueProps<Item> {
  readonly multiple: true;
  readonly value?: readonly CascaderPath[];
  readonly defaultValue?: readonly CascaderPath[];
  readonly onValueChange?: (value: readonly CascaderPath[], event: CascaderValueChangeEvent<readonly (readonly Item[])[]>) => void;
}

interface CascaderOwnProps<Item>
  extends CascaderDataProps<Item>,
    Omit<DropdownControlProps, 'onScrollToEnd' | 'icons'>,
    DropdownFieldProps,
    DropdownDomProps {
  /** Replacements of the built-in icons. */
  readonly icons?: Pick<DropdownIcons, 'trigger' | 'clear' | 'remove' | 'loading'> | undefined;
  /** A column was scrolled to its end; once per column length. `path` leads to the parent of the column, empty for the first one. */
  readonly onScrollToEnd?: ((path: CascaderPath) => void) | undefined;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean, event: DropdownOpenChangeEvent) => void;
  /** `'popover'` (default), `'sheet'` (full-screen dialog) or `'auto'` (the sheet on coarse-pointer phones, decided at open time). */
  readonly popupMode?: 'popover' | 'sheet' | 'auto';

  /** Text of a single value. */
  readonly renderValue?: (props: CascaderPathProps<Item>) => ReactNode;
  /** One path of a multiple value (a chip or a text entry). Default: the labels joined with `pathSeparator`. */
  readonly renderPath?: (props: CascaderPathProps<Item>) => ReactNode;
  /** Replaces "+N" (`localeText.moreValues`) of `maxVisibleValues`; `paths` are the values left out. */
  readonly renderMoreValues?: ((props: CascaderMoreValuesRenderProps<Item>) => ReactNode) | undefined;
  /** Default `' / '`. */
  readonly pathSeparator?: string;
  /** Display of a multiple value. Default `'chips'`. */
  readonly valueDisplay?: 'chips' | 'text' | 'count';
  /** Paths shown before "+N"; `'responsive'` shows as many chips as fit on one line. */
  readonly maxVisibleValues?: number | 'responsive';

  /** A search field in the popup; matching paths replace the columns. */
  readonly searchable?: boolean;
  readonly searchPlaceholder?: string;
  /** Default `'contains'`. A named operator matches when any label of the path matches. */
  readonly searchOperator?: 'contains' | 'startsWith' | 'endsWith' | ((path: readonly Item[], text: string) => boolean);
  readonly searchSort?: (a: readonly Item[], b: readonly Item[], text: string) => number;
  readonly matchCase?: boolean;
  readonly ignoreAccents?: boolean;
  /** Most search results shown. Default 50. */
  readonly maxResults?: number;
  readonly onSearchChange?: (text: string, event: { readonly source: DropdownEventSource }) => void;
  /** Marks the matched characters with `<mark>`. */
  readonly highlightMatches?: boolean;

  readonly popupHeader?: ReactNode;
  readonly popupFooter?: ReactNode;

  /** Default `true`. */
  readonly clearable?: boolean;
  readonly placeholder?: string;
  readonly name?: string;
  readonly required?: boolean;
  readonly form?: string;
  readonly id?: string;
  readonly autoFocus?: boolean;
  /** Control size: `'sm'` 24px, `'md'` 32px (default), `'lg'` 40px tall. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  /** Fills the inline size of the container. Default `false`. */
  readonly fullWidth?: boolean | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly classNames?: Partial<Record<CascaderPart, string>>;
  readonly styles?: Partial<Record<CascaderPart, CSSProperties>>;
  /** The trigger `<button role="combobox">`. */
  readonly ref?: Ref<HTMLButtonElement>;
}

export interface CascaderSingleProps<Item> extends CascaderOwnProps<Item>, CascaderSingleValueProps<Item> {}

export interface CascaderMultipleProps<Item> extends CascaderOwnProps<Item>, CascaderMultipleValueProps<Item> {}

export type CascaderProps<Item = unknown> = CascaderSingleProps<Item> | CascaderMultipleProps<Item>;

interface CascaderPanelOwnProps<Item> extends CascaderDataProps<Item>, Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange' | 'children' | 'role'> {
  readonly classNames?: Partial<Record<'columns' | 'column' | 'item', string>>;
  readonly styles?: Partial<Record<'columns' | 'column' | 'item', CSSProperties>>;
  /** The `role="tree"` root. */
  readonly ref?: Ref<HTMLDivElement>;
}

export interface CascaderPanelSingleProps<Item> extends CascaderPanelOwnProps<Item>, CascaderSingleValueProps<Item> {}

export interface CascaderPanelMultipleProps<Item> extends CascaderPanelOwnProps<Item>, CascaderMultipleValueProps<Item> {}

export type CascaderPanelProps<Item = unknown> = CascaderPanelSingleProps<Item> | CascaderPanelMultipleProps<Item>;
