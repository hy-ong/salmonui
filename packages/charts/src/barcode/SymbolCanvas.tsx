'use client';

// Canvas view of `QRCode` (`renderer="canvas"`). The modules are drawn from
// the same matrix as the SVG, after hydration, and so is the image of
// `logoSrc` once it has loaded; until then, and for a `logo` node, the logo is
// an element over the canvas, and the caption one under it. The instance API works on an SVG built
// when it is asked for, so every export is the one of the SVG renderer.

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { onThemeChange } from '../internal/theme-change.js';
import { drawingToSvg, FONT_SIZE, type Drawing } from './render.js';
import { useSymbol, type SymbolSvgProps } from './SymbolSvg.js';

export interface SymbolCanvasProps extends SymbolSvgProps {
  readonly drawing: Drawing;
  /** The same symbol with modules of one unit and no caption. */
  readonly grid: Drawing;
}

const XMLNS = 'http://www.w3.org/2000/svg';

export function SymbolCanvas(props: SymbolCanvasProps): ReactNode {
  const { drawing: dr, grid, color, background, label, logoSrc } = props;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  // The settled request of the current `logoSrc`: the image to draw, or null when it cannot be. An image of
  // another origin without CORS would taint the canvas, which could then not be saved: it is requested with
  // CORS, and when that fails again without, as the element over the canvas.
  const [settled, setSettled] = useState<{ readonly src: string; readonly image: HTMLImageElement | null } | null>(null);
  const logo = settled && settled.src === logoSrc ? settled : null;
  const image = logo?.image ?? null;
  const settle = (el: HTMLImageElement): void => {
    if (logoSrc && !logo) setSettled({ src: logoSrc, image: el.naturalWidth > 0 && el.naturalHeight > 0 ? el : null });
  };
  // The server's image may have settled before hydration.
  useLayoutEffect(() => {
    if (imageRef.current?.complete) settle(imageRef.current);
  }, [logoSrc]); // eslint-disable-line react-hooks/exhaustive-deps

  useSymbol(props, () => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    // Outside the page an SVG resolves no variables: the canvas has the colors.
    const style = getComputedStyle(canvas);
    const markup = drawingToSvg(dr, label, style.color, style.backgroundColor, logoSrc);
    const svg = canvas.ownerDocument.importNode(new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement, true) as Element as SVGSVGElement;
    if (dr.logo && logoRef.current && !logoSrc) {
      const box = canvas.ownerDocument.createElementNS(XMLNS, 'foreignObject');
      for (const [name, value] of [['x', dr.logo.x], ['y', dr.logo.y], ['width', dr.logo.size], ['height', dr.logo.size]] as const) box.setAttribute(name, `${value}`);
      const logo = logoRef.current.cloneNode(true) as HTMLElement;
      logo.removeAttribute('style');
      box.append(logo);
      svg.append(box);
    }
    return svg;
  });

  useLayoutEffect(() => {
    const canvas = canvasRef.current!;
    const view = canvas.ownerDocument.defaultView!;
    const paint = (): void => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      // Whole device pixels per module: no seams between the modules.
      const scale = Math.max(1, Math.ceil((dr.width / grid.width) * (view.devicePixelRatio || 1) - 0.01));
      canvas.width = grid.width * scale;
      canvas.height = grid.height * scale;
      const style = view.getComputedStyle(canvas);
      ctx.fillStyle = style.backgroundColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.fillStyle = style.color;
      ctx.fill(new Path2D(grid.d));
      if (image && grid.logo) {
        const { x, y, size } = grid.logo;
        const fit = size / Math.max(image.naturalWidth, image.naturalHeight);
        const width = image.naturalWidth * fit;
        const height = image.naturalHeight * fit;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(image, x + (size - width) / 2, y + (size - height) / 2, width, height);
      }
    };
    const abort = new AbortController();
    const watchDensity = (): void => {
      const change = (): void => {
        paint();
        watchDensity();
      };
      view.matchMedia?.(`(resolution: ${view.devicePixelRatio}dppx)`).addEventListener('change', change, { once: true, signal: abort.signal });
    };
    paint();
    watchDensity();
    const stop = onThemeChange(canvas, paint);
    return () => {
      abort.abort();
      stop();
    };
  }, [dr.width, grid, color, background, image]);

  const percent = (value: number): string => `${(value / grid.width) * 100}%`;
  const box: CSSProperties | undefined = grid.logo && { position: 'absolute', insetInlineStart: percent(grid.logo.x), insetBlockStart: percent(grid.logo.y), inlineSize: percent(grid.logo.size), blockSize: percent(grid.logo.size) };
  return (
    <div {...props.extra} className={`salmon-viz ${props.family}${props.className ? ` ${props.className}` : ''}`} style={{ inlineSize: dr.width, background, ...props.style }} role="img" aria-label={label} data-renderer="canvas">
      <div className={`${props.family}-canvas`}>
        <canvas ref={canvasRef} style={{ color, backgroundColor: background }} aria-hidden="true" />
        {box && (props.logo || (logoSrc && !image)) ? (
          <div ref={logoRef} className={`${props.family}-logo`} style={box}>
            {props.logo ?? (
              <img
                key={`${logo ? 'plain' : 'cors'} ${logoSrc}`}
                ref={imageRef}
                className={`${props.family}-logo-image`}
                crossOrigin={logo ? undefined : 'anonymous'}
                src={logoSrc}
                alt=""
                onLoad={(e) => settle(e.currentTarget)}
                onError={(e) => settle(e.currentTarget)}
              />
            )}
          </div>
        ) : null}
      </div>
      {dr.texts.map((t) => (
        <div key={t.text} className={`${props.family}-caption`} style={{ color, fontSize: FONT_SIZE }} aria-hidden="true">
          {t.text}
        </div>
      ))}
    </div>
  );
}
