// Props shared by the stacked and dot symbologies (`Pdf417`, `Gs1DataBar`,
// `DotCode`): the output, color, accessibility and invalid-value options of
// `Barcode`, plus the text and the accessible name rule of every symbology.

import type { CSSProperties, Ref, SVGProps } from 'react';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { formatMessage, type LocaleMessage } from '../internal/message.js';
import type { BarcodeReason, EncodeFailure } from './encode/fail.js';
import type { BarcodeApi, BarcodeInvalidEvent } from './SymbolSvg.js';

/**
 * Text of the barcode components (`localeText` prop; the `barcode` entry of a `LocaleProvider`
 * catalog): the accessible name of a value that cannot be encoded, the `{reason}` in it, and the
 * QRCode status texts.
 * A key left out keeps the English text; `onInvalid` always reports the English reason.
 * Parameters: `{type}` the symbology, `{character}`, `{min}` and `{count}` the allowed lengths (`{count}` picks the plural form),
 * `{ai}` a GS1 application identifier, `{codeSet}`, `{version}`, `{size}`, `{rows}`, `{columns}`.
 */
export interface BarcodeText extends Readonly<Record<BarcodeReason, LocaleMessage>> {
  /** `{reason}`. Default `"Invalid barcode: {reason}"`. */
  readonly invalidBarcode: string;
  /** `{reason}`. Default `"Invalid QR code: {reason}"`. */
  readonly invalidQRCode: string;
  /** QRCode `status="loading"`, read by screen readers. Default `"Loading"`. */
  readonly qrLoading: string;
  /** QRCode `status="expired"`. Default `"QR code expired"`. */
  readonly qrExpired: string;
  /** Button of an expired QRCode with `onRefresh`. Default `"Refresh"`. */
  readonly qrRefresh: string;
  /** QRCode `status="scanned"`. Default `"Scanned"`. */
  readonly qrScanned: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly barcode?: Partial<BarcodeText> | undefined;
  }
}

export interface SymbolTextProps {
  /** Accessible name; default the encoded value. */
  readonly label?: string | undefined;
  /** Accessible name when the value cannot be encoded (`{reason}` is replaced). Default `localeText.invalidBarcode` (QRCode: `invalidQRCode`). */
  readonly invalidLabel?: string | undefined;
  /** BCP 47 locale for the plural forms of `localeText`; default the nearest `LocaleProvider`'s. */
  readonly locale?: string | undefined;
  /** Text of an invalid value and of the QRCode statuses, over the nearest `LocaleProvider`'s `barcode` entry. */
  readonly localeText?: Partial<BarcodeText> | undefined;
}

export type SymbolSvgPassthrough = Omit<SVGProps<SVGSVGElement>, 'ref' | 'width' | 'height' | 'color' | 'type' | 'children' | 'className' | 'style' | 'role' | 'aria-label' | 'onInvalid' | 'rows' | 'columns'>;

export interface SymbolBaseProps extends SymbolSvgPassthrough, SymbolTextProps {
  /** The data to encode. */
  readonly value: string;
  /** Human-readable text under the symbol: `true` shows the value, a string replaces it, `false` hides it. */
  readonly text?: boolean | string | undefined;
  /** Module (narrow bar or dot) size in px. */
  readonly moduleSize?: number | undefined;
  /** Total width in px (overrides `moduleSize`). */
  readonly width?: number | undefined;
  /** Keep the quiet zone (default true). */
  readonly quietZone?: boolean | undefined;
  /** Bar color: a data color, default `#000000` (scanners need dark on light in every color scheme). */
  readonly color?: string | undefined;
  /** Background color: a data color, default `#ffffff`. */
  readonly background?: string | undefined;
  readonly onInvalid?: ((event: BarcodeInvalidEvent) => void) | undefined;
  readonly ref?: Ref<BarcodeApi> | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

/** The accessible name of a symbol: the label or the value, or the invalid reason. */
export function useSymbolName(result: { readonly ok: true } | EncodeFailure, value: string, { label, invalidLabel, locale, localeText }: SymbolTextProps, qr?: boolean): string {
  const text = useLocaleText('barcode', localeText);
  const lang = useLocale(locale);
  if (result.ok) return label ?? value;
  return formatMessage(invalidLabel ?? text?.[qr ? 'invalidQRCode' : 'invalidBarcode'] ?? `Invalid ${qr ? 'QR code' : 'barcode'}: {reason}`, { reason: formatMessage(text?.[result.code as BarcodeReason] ?? result.reason, result.params, lang) });
}
