'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';

// `@salmonui/dropdowns/auto-complete`: AutoComplete, a text field with
// suggestions. Its texts are the `combobox` family's.
export { AutoComplete } from './auto-complete/AutoComplete.js';
export { COMBOBOX_DEFAULT_LOCALE_TEXT as AUTO_COMPLETE_DEFAULT_LOCALE_TEXT } from './combobox/Combobox.js';
export type { AutoCompleteProps, AutoCompleteValueChangeEvent } from './auto-complete/AutoComplete.js';
export type { AutoCompleteInputProps } from './combobox/Combobox.js';
export type {
  DropdownEventSource as AutoCompleteEventSource,
  DropdownItemRenderProps as AutoCompleteItemRenderProps,
  DropdownLocaleText as AutoCompleteLocaleText,
  DropdownOpenChangeEvent as AutoCompleteOpenChangeEvent,
  RemoteSource as AutoCompleteRemoteSource,
  SearchOperator as AutoCompleteSearchOperator,
} from './dropdown/types.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/dropdowns/auto-complete', 'salmon-combobox');
