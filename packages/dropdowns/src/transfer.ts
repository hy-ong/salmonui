'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';

// `@salmonui/dropdowns/transfer`: Transfer (two lists and move buttons),
// composed from the Listbox of this package.
export { Transfer } from './transfer/Transfer.js';
export { TRANSFER_DEFAULT_LOCALE_TEXT } from './transfer/locale.js';
export type { TransferLocaleText } from './transfer/locale.js';
export type {
  TransferDirection,
  TransferKey,
  TransferListRenderProps,
  TransferPart,
  TransferProps,
  TransferSearchOperator,
  TransferSelection,
  TransferValueChangeEvent,
} from './transfer/types.js';
export type { ListboxEventSource as TransferEventSource, ListboxItemState as TransferItemState } from './listbox/types.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/dropdowns/transfer', 'salmon-transfer');
