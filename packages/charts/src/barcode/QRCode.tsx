'use client';

// `<QRCode>`: imports only the QR encoder, so
// `import { QRCode } from '@salmonui/charts/barcode'` tree-shakes the 1D and
// Data Matrix code away.

import { useEffect, useMemo, type CSSProperties, type ReactNode, type Ref, type SVGProps } from 'react';
import { DEV, warnOnce } from '@salmonui/core/internal/dev';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { encodeQR, type QRErrorCorrection, type QRMode } from './encode/qr.js';
import { layoutMatrix } from './render.js';
import { useSymbolName, type BarcodeText, type SymbolTextProps } from './props.js';
import { SymbolCanvas } from './SymbolCanvas.js';
import { SymbolSvg, type BarcodeInvalidEvent, type QRCodeApi, type SymbolSvgProps } from './SymbolSvg.js';

export type { QRErrorCorrection, QRMode };

export type QRCodeStatus = 'active' | 'loading' | 'expired' | 'scanned';

/** Argument of `renderStatus`. */
export interface QRCodeStatusInfo {
  readonly status: Exclude<QRCodeStatus, 'active'>;
  /** The status texts after `localeText` and the `LocaleProvider` catalog. */
  readonly localeText: Pick<BarcodeText, 'qrLoading' | 'qrExpired' | 'qrRefresh' | 'qrScanned'>;
  readonly onRefresh: (() => void) | undefined;
  /** What the component renders without `renderStatus`. */
  readonly defaultContent: ReactNode;
}

type SvgPassthrough = Omit<SVGProps<SVGSVGElement>, 'ref' | 'width' | 'height' | 'color' | 'mode' | 'version' | 'mask' | 'children' | 'className' | 'style' | 'role' | 'aria-label' | 'onInvalid'>;

export interface QRCodeProps extends SvgPassthrough, SymbolTextProps {
  readonly value: string;
  /** Default `'m'`, or `'h'` with a `logo` or `logoSrc` (see `boostErrorCorrection`). */
  readonly errorCorrection?: QRErrorCorrection | undefined;
  /** `'auto'` (default): the smallest version 1..40 that fits. */
  readonly version?: 'auto' | number | undefined;
  /** Default `'auto'`: numeric, alphanumeric or byte (UTF-8), whichever encodes the whole value. */
  readonly mode?: QRMode | undefined;
  /** GS1 QR Code: `value` is an element string `(01)…(10)…`. */
  readonly gs1?: boolean | undefined;
  /** Mask 0..7 (default: the lowest ISO penalty). */
  readonly mask?: number | undefined;
  /** Centered over a cleared area (about 22 % of the symbol width); raises the default error correction to `'h'`. */
  readonly logo?: ReactNode;
  /** Logo image URL, used like `logo`; `logo` wins when both are given. */
  readonly logoSrc?: string | undefined;
  /** Width and height of the logo area in px of the drawn symbol (default about 22 % of its width, at most 30 %). */
  readonly logoSize?: number | undefined;
  /**
   * Unset: a logo raises the default error correction to `'h'`. `false`: it does not (`errorCorrection`, else `'m'`).
   * `true`: also raise the level as far as the symbol holds it without a higher version.
   */
  readonly boostErrorCorrection?: boolean | undefined;
  /** Covers the symbol with a loading, expired or scanned layer; `'active'` shows the symbol. */
  readonly status?: QRCodeStatus | undefined;
  /** With `status="expired"`, shows a refresh button that calls this. */
  readonly onRefresh?: (() => void) | undefined;
  /** Replaces the content of the status layer. */
  readonly renderStatus?: ((info: QRCodeStatusInfo) => ReactNode) | undefined;
  /** Border and padding around the symbol. Default false. */
  readonly bordered?: boolean | undefined;
  /** Module size in px (default 4). */
  readonly moduleSize?: number | undefined;
  /** Total width (and height) in px; overrides `moduleSize`. */
  readonly width?: number | undefined;
  readonly quietZone?: boolean | undefined;
  /** Optional caption under the symbol: `true` shows the value. */
  readonly text?: boolean | string | undefined;
  /** `'canvas'` draws the symbol on a `<canvas>` in a `<div>`, after hydration. Default `'svg'`. */
  readonly renderer?: 'svg' | 'canvas' | undefined;
  /** Module color: a data color, default `#000000`. */
  readonly color?: string | undefined;
  readonly background?: string | undefined;
  readonly onInvalid?: ((event: BarcodeInvalidEvent) => void) | undefined;
  readonly ref?: Ref<QRCodeApi> | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

/** Fraction of the symbol width cleared for a logo (well inside level H's 30 % recovery). */
export const QR_LOGO_FRACTION = 0.22;

export function QRCode(props: QRCodeProps): ReactNode {
  const { value, errorCorrection, version, mode, gs1, mask, logo, logoSrc, logoSize, boostErrorCorrection: boost, status, onRefresh, renderStatus, bordered, moduleSize, width, quietZone, text, renderer, color = '#000000', background = '#ffffff', label: _label, invalidLabel: _invalidLabel, locale: _locale, localeText: _localeText, onInvalid, ref, className, style, ...rest } = props;
  const hasNode = logo !== undefined && logo !== null && logo !== false;
  const src = hasNode || !logoSrc ? undefined : logoSrc;
  const hasLogo = hasNode || src !== undefined;
  const ecl = errorCorrection ?? (hasLogo && boost !== false ? 'h' : 'm');
  const result = useMemo(() => {
    const options = { errorCorrection: ecl, version, mode, gs1, mask };
    const base = encodeQR(value, options);
    if (boost && base.ok) {
      // Highest first; a level that does not fit the version fails before any matrix work.
      for (const level of ['h', 'q', 'm', 'l'] as const) {
        if (level === ecl) break;
        const raised = encodeQR(value, { ...options, errorCorrection: level, version: base.symbol.version });
        if (raised.ok) return raised;
      }
    }
    return base;
  }, [value, ecl, boost, version, mode, gs1, mask]);
  const drawing = useMemo(
    () => (result.ok ? layoutMatrix(result.symbol, { moduleSize, width, quietZone, logoFraction: hasLogo ? QR_LOGO_FRACTION : 0, logoSize: hasLogo ? logoSize : undefined, text: typeof text === 'string' ? text : text === true ? value : null }) : null),
    [result, moduleSize, width, quietZone, hasLogo, logoSize, text, value],
  );
  const grid = useMemo(() => {
    if (renderer !== 'canvas' || !result.ok) return null;
    // `logoSize` is in px of the drawn symbol: in modules here.
    const side = result.symbol.width + (quietZone === false ? 0 : result.symbol.quietZone * 2);
    const module = width ? width / side : (moduleSize ?? 4);
    return layoutMatrix(result.symbol, { moduleSize: 1, quietZone, logoFraction: hasLogo ? QR_LOGO_FRACTION : 0, logoSize: hasLogo && logoSize ? logoSize / module : undefined, text: null });
  }, [renderer, result, moduleSize, width, quietZone, hasLogo, logoSize]);
  const clamped = drawing?.logo?.clamped === true && logoSize !== undefined;
  useEffect(() => {
    if (DEV && clamped) warnOnce(`qr-logo-size:${logoSize}`, `QRCode: logoSize ${logoSize} exceeds 30 % of the symbol width and was reduced.`);
  }, [clamped, logoSize]);
  const statusText = useLocaleText('barcode', props.localeText);
  const name = useSymbolName(result, value, props, true);
  const extra = result.ok ? { ...rest, 'data-version': result.symbol.version, 'data-error-correction': result.symbol.errorCorrection } : rest;
  const framed = status !== undefined || bordered === true;
  const view: SymbolSvgProps = {
    family: 'salmon-qr-code',
    drawing,
    label: name,
    failure: result.ok ? null : result,
    color,
    background,
    logo: hasNode ? logo : undefined,
    logoSrc: src,
    className: framed ? undefined : className,
    style: framed ? undefined : style,
    apiRef: ref,
    onInvalid,
    extra,
    idHint: 'qr',
  };
  const symbol = drawing && grid ? <SymbolCanvas {...view} drawing={drawing} grid={grid} /> : <SymbolSvg {...view} />;
  if (!framed) return symbol;
  let layer: ReactNode = null;
  if (status !== undefined && status !== 'active') {
    const t = {
      qrLoading: statusText?.qrLoading ?? 'Loading',
      qrExpired: statusText?.qrExpired ?? 'QR code expired',
      qrRefresh: statusText?.qrRefresh ?? 'Refresh',
      qrScanned: statusText?.qrScanned ?? 'Scanned',
    };
    const defaultContent =
      status === 'loading' ? (
        <>
          <span className="salmon-qr-code-spinner" aria-hidden="true" />
          <span className="salmon-qr-code-sr">{t.qrLoading}</span>
        </>
      ) : status === 'expired' ? (
        <>
          <span>{t.qrExpired}</span>
          {onRefresh ? (
            <button type="button" className="salmon-qr-code-refresh" onClick={onRefresh}>
              {t.qrRefresh}
            </button>
          ) : null}
        </>
      ) : (
        <span>{t.qrScanned}</span>
      );
    layer = (
      <div className="salmon-qr-code-status" role="status">
        {renderStatus ? renderStatus({ status, localeText: t, onRefresh, defaultContent }) : defaultContent}
      </div>
    );
  }
  return (
    <div className={`salmon-qr-code-frame${className ? ` ${className}` : ''}`} style={style} data-bordered={bordered ? '' : undefined} data-status={status ?? 'active'}>
      {symbol}
      {layer}
    </div>
  );
}
