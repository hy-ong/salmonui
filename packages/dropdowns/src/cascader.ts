'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';

// `@salmonui/dropdowns/cascader`: Cascader (a dropdown that opens one column
// per level) and CascaderPanel (the columns inline). The popup of Cascader is
// a lazy chunk.
export { Cascader } from './cascader/CascaderField.js';
export { CascaderPanel } from './cascader/CascaderPanel.js';
export { CASCADER_DEFAULT_LOCALE_TEXT } from './cascader/locale.js';
export type { CascaderLocaleText } from './cascader/locale.js';
export type {
  CascaderCheckedStrategy,
  CascaderDataProps,
  CascaderItemRenderProps,
  CascaderMoreValuesRenderProps,
  CascaderMultipleProps,
  CascaderPanelMultipleProps,
  CascaderPanelProps,
  CascaderPanelSingleProps,
  CascaderPart,
  CascaderPath,
  CascaderPathProps,
  CascaderProps,
  CascaderSingleProps,
  CascaderValueChangeEvent,
} from './cascader/types.js';
export type {
  DropdownEventSource as CascaderEventSource,
  DropdownOpenChangeEvent as CascaderOpenChangeEvent,
  DropdownOpenChangeReason as CascaderOpenChangeReason,
  DropdownValueChangeReason as CascaderValueChangeReason,
} from './dropdown/types.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/dropdowns/cascader', 'salmon-cascader');
