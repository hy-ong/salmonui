'use client';

// Shared SVG view and instance API of `Barcode` and `QRCode`. Final markup on the server (no measurement), never
// mirrored in RTL (`direction: ltr` on the root: a mirrored symbol does not
// scan). Export code is a lazy chunk (`internal/viz/export.ts`).

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode, type Ref } from 'react';
import { DEV, warnOnce } from '@salmonui/core/internal/dev';
import { useStableHandle } from '../internal/handle.js';
import type { EncodeFailure } from './encode/fail.js';
import { drawingToSvg, FONT_SIZE, hexContrast, type Drawing } from './render.js';

export type BarcodeImageFormat = 'png' | 'jpeg' | 'svg';

export interface BarcodeExportOptions {
  readonly format?: BarcodeImageFormat | undefined;
  /** Default `barcode.<format>`. */
  readonly fileName?: string | undefined;
  /** Raster scale on top of the device pixel ratio. Default 1. */
  readonly scale?: number | undefined;
}

/** Instance reached through `ref` on `Barcode` and `QRCode`. */
export interface BarcodeApi {
  /** The root `<svg>` (null before mount). With `renderer="canvas"`, a new SVG of the symbol outside the page. */
  readonly element: SVGSVGElement | null;
  /** Standalone SVG markup; works without a DOM (server, tests). */
  toSVGString(): string;
  toBlob(format?: BarcodeImageFormat, options?: Omit<BarcodeExportOptions, 'format' | 'fileName'>): Promise<Blob>;
  toDataURL(format?: BarcodeImageFormat, options?: Omit<BarcodeExportOptions, 'format' | 'fileName'>): Promise<string>;
  /** Downloads the symbol; settles after the download started. */
  export(options?: BarcodeExportOptions): Promise<void>;
}

export type QRCodeApi = BarcodeApi;

export interface BarcodeInvalidEvent {
  readonly reason: string;
}

export interface SymbolSvgProps {
  readonly family: 'salmon-barcode' | 'salmon-qr-code';
  readonly drawing: Drawing | null;
  readonly label: string;
  /** The failed encode of the current value (memoized by the component), or null. */
  readonly failure: EncodeFailure | null;
  readonly color: string;
  readonly background: string;
  readonly logo?: ReactNode;
  /** Logo image URL, drawn when there is no `logo` node. */
  readonly logoSrc?: string | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly apiRef?: Ref<BarcodeApi> | undefined;
  readonly onInvalid?: ((event: BarcodeInvalidEvent) => void) | undefined;
  readonly extra: Record<string, unknown>;
  readonly idHint: string;
}

/** Contrast below which a scanner may fail to read the symbol (development warning). */
export const MIN_SCAN_CONTRAST = 3;

/** The instance API and the reports of a symbol; `getSvg` is the drawn SVG (null before mount). */
export function useSymbol(props: SymbolSvgProps, getSvg: () => SVGSVGElement | null): void {
  const { drawing: dr, failure, color, background, onInvalid } = props;
  const markup = () => (dr ? drawingToSvg(dr, props.label, color, background, props.logoSrc) : `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${props.label.replace(/"/g, '&quot;')}"/>`);
  useStableHandle(props.apiRef, () => {
    const blob = async (format: BarcodeImageFormat = 'png', options: { scale?: number | undefined } = {}): Promise<Blob> => {
      const svg = getSvg();
      const type = 'image/svg+xml;charset=utf-8';
      // An SVG loaded as an image (or saved as a file) does not fetch external images: inline them.
      const url = dr?.logo && props.logoSrc && !props.logoSrc.startsWith('data:') ? props.logoSrc : undefined;
      if (!url && (format === 'svg' || !svg)) return new Blob([svg ? new XMLSerializer().serializeToString(svg) : markup()], { type });
      const io = await import('../internal/viz/export.js');
      if (!url) return io.toBlob(svg!, { format, scale: options.scale, background });
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Salmon UI: logo request failed with status ${response.status}`);
      const data = await io.blobToDataURL(await response.blob());
      const inline = (source: string) => source.replace(/(<image\b[^>]*?\shref=")[^"]*/, `$1${data}`);
      if (format === 'svg' || !svg) return new Blob([inline(svg ? new XMLSerializer().serializeToString(svg) : markup())], { type });
      const { width, height } = io.sizeOf(svg);
      return io.svgToBlob(inline(io.serializeSvg(svg, background)), width, height, format, options.scale);
    };
    return {
      get element() {
        return getSvg();
      },
      toSVGString() {
        const svg = typeof XMLSerializer === 'undefined' ? null : getSvg();
        return svg ? new XMLSerializer().serializeToString(svg) : markup();
      },
      toBlob: blob,
      async toDataURL(format = 'png', options = {}) {
        const io = await import('../internal/viz/export.js');
        return io.blobToDataURL(await blob(format, options));
      },
      async export(options = {}) {
        const format = options.format ?? 'png';
        const b = await blob(format, { scale: options.scale });
        const io = await import('../internal/viz/export.js');
        io.download(b, options.fileName ?? `barcode.${format === 'jpeg' ? 'jpg' : format}`);
      },
    };
  });
  // One report per failed encode: an inline handler that sets state must not fire again on its own render.
  const handler = useRef(onInvalid);
  useLayoutEffect(() => {
    handler.current = onInvalid;
  });
  useEffect(() => {
    if (!failure) return;
    const { reason } = failure;
    handler.current?.({ reason });
    // An application that handles `onInvalid` gets no console noise.
    if (DEV && !handler.current) warnOnce(`barcode-invalid:${props.idHint}:${reason}`, `${props.family === 'salmon-qr-code' ? 'QRCode' : 'Barcode'}: ${reason}`);
  }, [failure, props.family, props.idHint]);
  useEffect(() => {
    if (!DEV) return;
    const c = hexContrast(color, background);
    if (c !== undefined && c < MIN_SCAN_CONTRAST) warnOnce(`barcode-contrast:${color}:${background}`, `${props.family === 'salmon-qr-code' ? 'QRCode' : 'Barcode'}: color ${color} on ${background} has contrast ${c.toFixed(2)}:1; scanners need a dark symbol on a light background (at least ${MIN_SCAN_CONTRAST}:1).`);
  }, [color, background, props.family]);
}

export function SymbolSvg(props: SymbolSvgProps): ReactNode {
  const { drawing: dr, color, background } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  useSymbol(props, () => svgRef.current);
  const className = `salmon-viz ${props.family}${props.className ? ` ${props.className}` : ''}`;
  if (!dr) {
    return <svg {...props.extra} ref={svgRef} className={className} style={props.style} role="img" aria-label={props.label} data-invalid="" width={0} height={0} />;
  }
  return (
    <svg
      {...props.extra}
      ref={svgRef}
      className={className}
      style={props.style}
      role="img"
      aria-label={props.label}
      width={dr.width}
      height={dr.height}
      viewBox={`0 0 ${dr.width} ${dr.height}`}
      direction="ltr"
    >
      <rect width={dr.width} height={dr.height} fill={background} />
      <path d={dr.d} fill={color} shapeRendering="crispEdges" />
      {dr.bearer ? <path d={dr.bearer} fill={color} shapeRendering="crispEdges" /> : null}
      {dr.texts.map((t, i) => (
        <text key={i} x={t.x} y={t.y} textAnchor={t.anchor} fontSize={FONT_SIZE} fill={color} aria-hidden="true">
          {t.text}
        </text>
      ))}
      {dr.logo && props.logo ? (
        <foreignObject x={dr.logo.x} y={dr.logo.y} width={dr.logo.size} height={dr.logo.size}>
          <div className={`${props.family}-logo`}>{props.logo}</div>
        </foreignObject>
      ) : dr.logo && props.logoSrc ? (
        <image x={dr.logo.x} y={dr.logo.y} width={dr.logo.size} height={dr.logo.size} href={props.logoSrc} preserveAspectRatio="xMidYMid meet" />
      ) : null}
    </svg>
  );
}
