/** Static texts of `Transfer`. Plain JSON, safe to pass from a server component. */
export interface TransferLocaleText {
  readonly sourceList: string;
  readonly targetList: string;
  readonly moveToTarget: string;
  readonly moveToSource: string;
  /** `{label}`: the item's label. */
  readonly remove: string;
  readonly selectAll: string;
  readonly searchLabel: string;
  readonly noData: string;
  readonly noResults: string;
  readonly previousPage: string;
  readonly nextPage: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly transfer?: Partial<TransferLocaleText> | undefined;
  }
}

export const TRANSFER_DEFAULT_LOCALE_TEXT: TransferLocaleText = Object.freeze({
  sourceList: 'Available',
  targetList: 'Selected',
  moveToTarget: 'Move to selected',
  moveToSource: 'Move to available',
  remove: 'Remove {label}',
  selectAll: 'Select all',
  searchLabel: 'Search',
  noData: 'No items',
  noResults: 'No matches found',
  previousPage: 'Previous page',
  nextPage: 'Next page',
});
