// Default static texts of Cascader: the shared dropdown texts plus the
// lazy-load status of a node.

import { DROPDOWN_DEFAULT_LOCALE_TEXT } from '../dropdown/locale.js';
import type { DropdownLocaleText } from '../dropdown/types.js';

/** Static texts (`CASCADER_DEFAULT_LOCALE_TEXT` holds the defaults). */
export interface CascaderLocaleText extends DropdownLocaleText {
  /** Status text of a node whose children are loading. */
  readonly loadingChildren: string;
}

export const CASCADER_DEFAULT_LOCALE_TEXT: CascaderLocaleText = Object.freeze({
  ...DROPDOWN_DEFAULT_LOCALE_TEXT,
  loadingChildren: 'Loading…',
});

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly cascader?: Partial<CascaderLocaleText> | undefined;
  }
}
