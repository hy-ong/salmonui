import { formatMessage, type LocaleMessage } from '@salmonui/core/internal/dates/index';

/** Static texts of `TreeView`; `{param}` templates. Plain JSON, safe to pass from a server component. */
export interface TreeViewLocaleText {
  readonly loading: string;
  readonly loadError: string;
  readonly retry: string;
  /** `{label}`: the inline editor's accessible name. */
  readonly rename: string;
  /**
   * Announced after a move: `{label}` (the item, or the number of items when several move), `{target}`, `{count}`
   * (the number of items, which picks the plural form).
   */
  readonly moved: LocaleMessage;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly treeView?: Partial<TreeViewLocaleText> | undefined;
  }
}

export const TREE_VIEW_DEFAULT_LOCALE_TEXT: TreeViewLocaleText = Object.freeze({
  loading: 'Loading…',
  loadError: 'Failed to load',
  retry: 'Retry',
  rename: 'Rename {label}',
  moved: '{label} moved',
});

/** Plural form by `count`, then `{param}` substitution. */
export const formatTreeViewText = formatMessage;
