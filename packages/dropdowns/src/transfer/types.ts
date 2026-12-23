import type { CSSProperties, HTMLAttributes, ReactNode, Ref, RefCallback, UIEvent } from 'react';
import type { ListboxEventSource, ListboxItemState, ListboxKey } from '../listbox/types.js';
import type { TransferLocaleText } from './locale.js';

/** An item value: one stable, unique key per item (`getItemValue`). */
export type TransferKey = ListboxKey;

/** One of the two lists. */
export type TransferDirection = 'source' | 'target';

/** Second argument of `onValueChange`. */
export interface TransferValueChangeEvent<T> {
  readonly source: ListboxEventSource;
  /** The list the items moved to. */
  readonly to: TransferDirection;
  /** The moved keys. */
  readonly values: readonly TransferKey[];
  /** The moved items. */
  readonly items: readonly T[];
  readonly previousValue: readonly TransferKey[];
}

/** The checked items of both lists. */
export interface TransferSelection {
  readonly source: readonly TransferKey[];
  readonly target: readonly TransferKey[];
}

/** `renderList` argument. */
export interface TransferListRenderProps<T> {
  readonly side: TransferDirection;
  /** The items of this list that match the search, not paged. */
  readonly items: readonly T[];
  readonly selectedValues: readonly TransferKey[];
  readonly disabled: boolean;
  readonly onItemSelect: (value: TransferKey, selected: boolean) => void;
  readonly onItemsSelect: (values: readonly TransferKey[], selected: boolean) => void;
  /** Moves items of the target list back to the source list (`oneWay` rows). Does nothing for the source list. */
  readonly onItemsRemove: (values: readonly TransferKey[]) => void;
  /** `ref` of the element that takes focus when items move to this list (it needs a `tabIndex`). Default: the scroll container around the list. */
  readonly listRef: RefCallback<HTMLElement>;
  /** `id` of the element naming this list, for `aria-labelledby`. */
  readonly labelId: string;
}

/** Built-in search operators, or a predicate over the item, the search text and the list. */
export type TransferSearchOperator<T> = 'startsWith' | 'contains' | 'endsWith' | ((item: T, text: string, side: TransferDirection) => boolean);

/** Part names of `classNames` / `styles`. */
export type TransferPart = 'root' | 'panel' | 'header' | 'title' | 'search' | 'list' | 'pagination' | 'footer' | 'actions' | 'action';

type TransferDomProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange' | 'children' | 'className' | 'style' | 'role'>;

export interface TransferProps<T> extends TransferDomProps {
  /** Items of both lists. */
  readonly data: readonly T[];
  /** Default: a primitive is its own value; objects read `value`. Keep accessors stable (module scope or `useCallback`). */
  readonly getItemValue?: (item: T) => TransferKey;
  /** Default: a primitive is its own label; objects read `label`. */
  readonly getItemLabel?: (item: T) => string;
  /** Default: objects read `disabled`. A disabled item cannot be moved. */
  readonly isItemDisabled?: (item: T) => boolean;
  /** Keys of the target list, shown in this order. */
  readonly value?: readonly TransferKey[];
  readonly defaultValue?: readonly TransferKey[];
  readonly onValueChange?: (value: readonly TransferKey[], event: TransferValueChangeEvent<T>) => void;
  /** Checked items of both lists. */
  readonly selection?: TransferSelection;
  readonly defaultSelection?: TransferSelection;
  readonly onSelectionChange?: (selection: TransferSelection) => void;
  readonly titles?: readonly [source: ReactNode, target: ReactNode];
  /** Text shown beside the icon of the move buttons. */
  readonly actionLabels?: readonly [toTarget: ReactNode, toSource: ReactNode];
  /** The target list has no checkboxes: each row has a remove button, and only the button towards the target is shown. */
  readonly oneWay?: boolean;
  readonly searchable?: boolean;
  readonly searchPlaceholder?: string;
  /** Default `'contains'`. */
  readonly searchOperator?: TransferSearchOperator<T>;
  readonly matchCase?: boolean;
  readonly ignoreAccents?: boolean;
  readonly onSearchChange?: (text: string, side: TransferDirection) => void;
  /** Select-all checkbox in each header. Default `true`. */
  readonly showSelectAll?: boolean;
  /** Pages each list. Lists drawn by `renderList` are not paged. */
  readonly pageSize?: number;
  /** List height in items. Default 8. */
  readonly maxVisibleItems?: number;
  readonly renderItem?: (state: ListboxItemState<T>) => ReactNode;
  readonly renderFooter?: (state: { readonly side: TransferDirection; readonly items: readonly T[]; readonly selectedValues: readonly TransferKey[] }) => ReactNode;
  /** Replaces the content of a list (table, tree). Return `undefined` for the default list. */
  readonly renderList?: (props: TransferListRenderProps<T>) => ReactNode;
  /** Replaces the count in a header. */
  readonly renderSelectAllLabel?: (state: { readonly side: TransferDirection; readonly selectedCount: number; readonly totalCount: number }) => ReactNode;
  readonly onListScroll?: (side: TransferDirection, event: UIEvent<HTMLDivElement>) => void;
  readonly disabled?: boolean;
  readonly invalid?: boolean;
  /** Marks the frames with the warning color; `invalid` wins. */
  readonly warning?: boolean;
  /** Name of the value in a `Form` that holds its values. */
  readonly name?: string;
  readonly localeText?: Partial<TransferLocaleText>;
  readonly fullWidth?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly classNames?: Partial<Record<TransferPart, string>>;
  readonly styles?: Partial<Record<TransferPart, CSSProperties>>;
  /** The root `role="group"` element. */
  readonly ref?: Ref<HTMLDivElement>;
}
