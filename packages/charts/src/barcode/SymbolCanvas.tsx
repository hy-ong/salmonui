'use client';

// Canvas view of `QRCode` (`renderer="canvas"`). The modules are drawn from
// the same matrix as the SVG, after hydration; the logo and the caption are
// elements over and under the canvas. The instance API works on an SVG built
// when it is asked for, so every export is the one of the SVG renderer.

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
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
  }, [dr.width, grid, color, background]);

  const percent = (value: number): string => `${(value / grid.width) * 100}%`;
  const box: CSSProperties | undefined = grid.logo && { position: 'absolute', insetInlineStart: percent(grid.logo.x), insetBlockStart: percent(grid.logo.y), inlineSize: percent(grid.logo.size), blockSize: percent(grid.logo.size) };
  return (
    <div {...props.extra} className={`salmon-viz ${props.family}${props.className ? ` ${props.className}` : ''}`} style={{ inlineSize: dr.width, background, ...props.style }} role="img" aria-label={label} data-renderer="canvas">
      <div className={`${props.family}-canvas`}>
        <canvas ref={canvasRef} style={{ color, backgroundColor: background }} aria-hidden="true" />
        {box && (props.logo || logoSrc) ? (
          <div ref={logoRef} className={`${props.family}-logo`} style={box}>
            {props.logo ?? <img className={`${props.family}-logo-image`} src={logoSrc} alt="" />}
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
