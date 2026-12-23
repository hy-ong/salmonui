'use client';

// Watermark. The server renders the container and its children; the layer is
// a DOM element created after hydration and owned here, not by React, so it
// can be restored when something else removes or edits it. Open dialogs below
// get their own layer through core's WatermarkContext.

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { WatermarkContext } from '@salmonui/core/internal/watermark';
import { drawTile, type Tile, type WatermarkOptions } from './draw.js';
import type { Pair, WatermarkFont, WatermarkText } from './geometry.js';
import { watchEnvironment } from './watch.js';

export type WatermarkPart = 'layer';

export interface WatermarkProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  /** Text; an array is one line per entry, each optionally with its own font. */
  readonly content?: string | WatermarkText | readonly (string | WatermarkText)[] | undefined;
  /** Image URL, over `content` (which shows if it fails to load). Cross-origin images need CORS headers. */
  readonly image?: string | undefined;
  /** px size of one mark. Default: the measured text; 120 for an image. */
  readonly width?: number | undefined;
  /** px. Default: the measured text; 64 for an image. */
  readonly height?: number | undefined;
  /** Degrees. Default -22. */
  readonly rotate?: number | undefined;
  /** Space between marks in steps of 0.25rem, one value or `[inline, block]`. Default 25. */
  readonly gap?: number | Pair | undefined;
  /** Start of the first mark from the top inline-start corner, in the same steps. Default half the gap. */
  readonly offset?: number | Pair | undefined;
  readonly font?: WatermarkFont | undefined;
  /** Of text without a `font.color` (images and colored text are drawn as they are). Default 0.15. */
  readonly opacity?: number | undefined;
  /** Default 9. */
  readonly zIndex?: number | undefined;
  /** Also cover dialogs and drawers opened inside. Default true. */
  readonly inherit?: boolean | undefined;
  /** Extra class of the layer over the content and over dialogs. */
  readonly classNames?: Partial<Record<WatermarkPart, string>> | undefined;
  /** Inline style of the layer (a blend mode); what places and shows the layer cannot be changed. */
  readonly styles?: Partial<Record<WatermarkPart, CSSProperties>> | undefined;
  /** The layer was removed or changed by something else; it is restored. */
  readonly onRemove?: (() => void) | undefined;
  /** The container element. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

interface LayerOptions extends WatermarkOptions {
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

interface Current {
  readonly options: LayerOptions;
  readonly image: HTMLImageElement | null;
}

// `!important` and the resets keep page stylesheets from hiding or moving the layer.
const BASE = Object.entries({
  position: 'absolute',
  inset: '0',
  display: 'block',
  visibility: 'visible',
  'content-visibility': 'visible',
  'box-sizing': 'border-box',
  width: 'auto',
  height: 'auto',
  'min-width': '0',
  'min-height': '0',
  'max-width': 'none',
  'max-height': 'none',
  margin: '0',
  padding: '0',
  border: '0',
  transform: 'none',
  translate: 'none',
  scale: 'none',
  rotate: 'none',
  'clip-path': 'none',
  filter: 'none',
  'pointer-events': 'none',
  'forced-color-adjust': 'none',
  '-webkit-print-color-adjust': 'exact',
  'print-color-adjust': 'exact',
  color: 'var(--salmon-text-primary)',
  'font-family': 'var(--salmon-font-sans)',
});

function cssText(options: WatermarkOptions, tile: Tile | null, rtl: boolean): string {
  const rules: [string, string][] = [...BASE, ['z-index', String(options.zIndex ?? 9)], ['opacity', tile?.mask ? String(options.opacity ?? 0.15) : '1']];
  if (tile) {
    const image = `url("${tile.url}")`;
    const size = `${tile.width}px ${tile.height}px`;
    // Physical keywords: background and mask positions have no logical form.
    const position = `${rtl ? 'right' : 'left'} ${tile.position[0]}px top ${tile.position[1]}px`;
    for (const prefix of tile.mask ? ['-webkit-mask', 'mask'] : ['background']) rules.push([`${prefix}-image`, image], [`${prefix}-size`, size], [`${prefix}-position`, position], [`${prefix}-repeat`, 'repeat']);
    if (tile.mask) rules.push(['background-color', 'var(--salmon-text-primary)']);
  }
  return rules.map(([name, value]) => `${name}:${value}!important`).join(';');
}

/** The caller's layer style as CSS text. Written on `layer`, which the caller overwrites. */
function ownCss(layer: HTMLElement, style: CSSProperties | undefined): string {
  layer.style.cssText = '';
  for (const [key, value] of Object.entries(style ?? {})) {
    const name = key.startsWith('--') ? key : key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    layer.style.setProperty(name, typeof value === 'number' ? `${value}px` : String(value));
  }
  return layer.style.cssText;
}

/** One guarded layer on `host`. */
function createLayer(host: Element, read: () => Current | null, onTamper: () => void): { paint(): void; remove(): void } {
  const doc = host.ownerDocument;
  let layer: HTMLDivElement | null = null;
  const paint = (): void => {
    // Our own writes are not observed.
    observer.disconnect();
    if (!layer || layer.parentNode !== host) {
      layer?.remove();
      layer = doc.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      host.append(layer);
    }
    const current = read();
    const node = layer;
    node.className = current?.options.className ? `salmon-watermark-layer ${current.options.className}` : 'salmon-watermark-layer';
    // Through CSSOM (not the style attribute), which a strict style-src CSP allows.
    const own = ownCss(layer, current?.options.style);
    layer.style.cssText = cssText(current?.options ?? {}, null, false);
    if (current) {
      const view = doc.defaultView!;
      const computed = view.getComputedStyle(layer);
      const rtl = computed.direction === 'rtl';
      const tile = drawTile(doc, current.options, current.image, {
        color: computed.color,
        family: computed.fontFamily || 'sans-serif',
        rootFontSize: Number.parseFloat(view.getComputedStyle(doc.documentElement).fontSize) || 16,
        rtl,
        ratio: view.devicePixelRatio || 1,
        // A canvas resolves neither variables nor `light-dark()`: the layer does. An invalid color keeps the text color.
        resolve: (color) => {
          node.style.setProperty('color', 'var(--salmon-text-primary)', 'important');
          node.style.setProperty('color', color, 'important');
          return computed.color;
        },
      });
      // The component's declarations are `!important`, so they win.
      layer.style.cssText = `${own}${cssText(current.options, tile, rtl)}`;
    }
    observer.observe(host, { childList: true });
    observer.observe(layer, { attributes: true, childList: true, characterData: true, subtree: true });
  };
  const observer: MutationObserver = new MutationObserver((records) => {
    const node = layer;
    if (!node || (node.parentNode === host && !records.some((r) => node.contains(r.target)))) return;
    node.remove();
    layer = null;
    paint();
    onTamper();
  });
  const unwatch = watchEnvironment(host, paint);
  return {
    paint,
    remove() {
      unwatch();
      observer.disconnect();
      layer?.remove();
      layer = null;
    },
  };
}

/** The layers of one Watermark: its container and the dialogs attached to it. */
function createStore(onTamper: () => void) {
  const layers = new Set<ReturnType<typeof createLayer>>();
  let current: Current | null = null;
  return {
    attach(host: Element): () => void {
      const layer = createLayer(host, () => current, onTamper);
      layers.add(layer);
      layer.paint();
      return () => {
        layers.delete(layer);
        layer.remove();
      };
    },
    /** Draws `options` on every layer (after the image loaded); returns the cancel. */
    show(options: LayerOptions): () => void {
      let live = true;
      const apply = (image: HTMLImageElement | null): void => {
        if (!live) return;
        current = { options, image };
        for (const layer of layers) layer.paint();
      };
      if (options.image) {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => apply(image);
        image.onerror = () => apply(null);
        image.src = options.image;
      } else apply(null);
      return () => {
        live = false;
      };
    },
  };
}

/** A container with a repeated text or image watermark over its content (`.salmon-watermark`). */
export function Watermark(props: WatermarkProps): ReactElement {
  const { content, image, width, height, rotate, gap, offset, font, opacity, zIndex, inherit = true, classNames, styles, onRemove, children, className, ref, ...rest } = props;
  const root = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, root);
  const removed = useRef(onRemove);
  useLayoutEffect(() => {
    removed.current = onRemove;
  });
  const [store] = useState(() => createStore(() => removed.current?.()));
  // By value: inline arrays and objects are new on every render but must not redraw.
  const key = JSON.stringify({ content, image, width, height, rotate, gap, offset, font, opacity, zIndex, className: classNames?.layer, style: styles?.layer } satisfies LayerOptions);
  useEffect(() => store.show(JSON.parse(key) as LayerOptions), [store, key]);
  useEffect(() => store.attach(root.current!), [store]);
  return (
    <WatermarkContext value={inherit ? store.attach : null}>
      <div {...rest} ref={setRef} className={className ? `salmon-watermark ${className}` : 'salmon-watermark'}>
        {children}
        {/* Keeps `children` an array: React would replace a lone string with textContent, taking the layer with it. */}
        {false}
      </div>
    </WatermarkContext>
  );
}
