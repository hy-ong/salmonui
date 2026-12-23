'use client';

// The full-screen image preview: a lazy chunk of `@salmonui/layout/image`,
// mounted while a preview is open. A native modal <dialog> through the core
// dialog host (top layer, inert page, Escape, focus return). Zooming about a
// point, dragging and pinching write the image's `transform` directly;
// React state gets the transform when a gesture ends.
//
// Keys: plus and minus zoom, 0 resets, R and Shift+R rotate. Arrow keys move
// a zoomed image; in a group the horizontal ones change the image (mirrored
// in RTL) and move it with Shift.

import { use, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode, type SyntheticEvent } from 'react';
import { createPortal } from 'react-dom';
import { useDialogHost } from '@salmonui/core/internal/dialog-host';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { WatermarkContext } from '@salmonui/core/internal/watermark';
import type { PreviewHostProps } from './host.js';
import { BrokenImage, useImageLoad } from './status.js';
import { IMAGE_DEFAULT_LOCALE_TEXT } from './text.js';
import { clamp, clampPan, cssTransform, initialTransform, panLimit, turn, zoomAt, type ImageTransform, type Point } from './transform.js';
import type { ImagePreviewAction, ImagePreviewActions, ImagePreviewIcons, ImagePreviewInfo, ImagePreviewPart } from './types.js';

const ICONS = {
  close: 'M4 4l8 8M12 4l-8 8',
  previous: 'M10 3 5 8l5 5',
  next: 'M6 3l5 5-5 5',
  zoomIn: 'M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.5 10.5 14 14M5 7h4M7 5v4',
  zoomOut: 'M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.5 10.5 14 14M5 7h4',
  rotateLeft: 'M3 3v4h4M3.5 7A5 5 0 1 1 5 11.5',
  rotateRight: 'M13 3v4H9m3.5 0A5 5 0 1 0 11 11.5',
  flipHorizontal: 'M8 1v14M6 3 2 13h4zm4 0 4 10h-4z',
  flipVertical: 'M1 8h14M3 6l10-4v4zm0 4 10 4v-4z',
  reset: 'M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4',
} as const;

const Icon = ({ name }: { readonly name: keyof typeof ICONS }): ReactElement => (
  <svg className={name === 'previous' || name === 'next' ? 'salmon-image-preview-arrow' : undefined} viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={ICONS[name]} />
  </svg>
);

/** `aria-disabled`, not `disabled`: at the last image or scale the button keeps the focus, and with it the keys. */
function Command(props: { readonly label: string; readonly className: string; readonly style: CSSProperties | undefined; readonly disabled?: boolean; readonly onPress: () => void; readonly children: ReactNode }): ReactElement {
  return (
    <button type="button" className={props.className} style={props.style} aria-label={props.label} title={props.label} aria-disabled={props.disabled || undefined} onClick={props.disabled ? undefined : props.onPress}>
      {props.children}
    </button>
  );
}

interface Gesture {
  readonly from: ImageTransform;
  /** The pointer, or the middle of two. */
  readonly at: Point;
  /** Distance of two pointers; 0 for one. */
  readonly distance: number;
}

const PAN_STEP = 64;
const stop = (event: SyntheticEvent): void => event.stopPropagation();

export function ImagePreview(props: PreviewHostProps): ReactElement {
  // As a modal Dialog, it renders in the nearest `dir` element or theme scope, else the body.
  const [scope, setScope] = useState<Element>();
  return scope ? <>{createPortal(<Surface {...props} />, scope)}</> : <template ref={(el) => void (el && setScope(el.closest('[dir],.salmon-theme-scope,body')!))} />;
}

function Surface(props: PreviewHostProps): ReactElement {
  const { items, current, onCurrentChange, onClose, options, renderCount, fallbackSrc, localeText } = props;
  const { minScale = 1, maxScale = 50, scaleStep = 0.5, movable = true, wheel = true, dismissible = true, backdrop = 'dim', closeIcon, renderToolbar, renderImage, classNames, styles } = options;
  const part = (name: ImagePreviewPart): { className: string; style: CSSProperties | undefined } => ({
    className: `salmon-image-preview${name === 'root' ? '' : name === 'image' ? '-img' : `-${name}`}${classNames?.[name] ? ` ${classNames[name]}` : ''}`,
    style: styles?.[name],
  });
  const button = (name?: 'close' | 'previous' | 'next'): { className: string; style: CSSProperties | undefined } => {
    const base = part('button');
    const own = name && part(name);
    return own ? { className: `${base.className} ${own.className}`, style: { ...base.style, ...own.style } } : base;
  };
  const text = { ...IMAGE_DEFAULT_LOCALE_TEXT, ...useLocaleText('image', localeText) };
  const image = items[current]!;
  const total = items.length;

  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  useDialogHost(dialog, { open: true, modal: true, escape: true, outside: false, onRequestClose: (reason) => reason === 'escape' && onClose() });
  const watermark = use(WatermarkContext);
  useLayoutEffect(() => (dialog.current ? watermark?.(dialog.current) : undefined), [watermark]);

  // Another image starts fitted again.
  const key = `${current} ${image.src}`;
  const [state, setState] = useState(() => ({ key, transform: initialTransform(minScale, maxScale) }));
  let transform = state.transform;
  if (state.key !== key) {
    transform = initialTransform(minScale, maxScale);
    setState({ key, transform });
  }
  const load = useImageLoad(image.src, fallbackSrc);

  // The transform on the screen: ahead of the state during a gesture.
  const live = useRef(transform);
  const paint = (next: ImageTransform, instant: boolean): void => {
    live.current = next;
    const img = load.ref.current;
    if (!img) return;
    img.style.transition = instant ? 'none' : '';
    img.style.transform = cssTransform(next);
  };
  useLayoutEffect(() => paint(transform, true), [key]);
  const commit = (next: ImageTransform, action: ImagePreviewAction, instant = false): void => {
    paint(next, instant);
    // The same picture (a move against the edge) is no change.
    if (cssTransform(next) === cssTransform(transform)) return;
    setState({ key, transform: next });
    options.onTransformChange?.(next, action);
  };

  const stageSize = (): { width: number; height: number } => ({ width: stage.current?.clientWidth ?? 0, height: stage.current?.clientHeight ?? 0 });
  // Layout size: the fitted image without its transform.
  const imageSize = (): { width: number; height: number } => ({ width: load.ref.current?.offsetWidth ?? 0, height: load.ref.current?.offsetHeight ?? 0 });
  const settle = (next: ImageTransform): ImageTransform => clampPan(next, imageSize(), stageSize());
  const limit = (scale: number): number => clamp(scale, minScale, maxScale);
  const fromCenter = (event: { readonly clientX: number; readonly clientY: number }): Point => {
    const r = stage.current!.getBoundingClientRect();
    return { x: event.clientX - r.left - r.width / 2, y: event.clientY - r.top - r.height / 2 };
  };
  const zoom = (factor: number, action: ImagePreviewAction, at: Point = { x: 0, y: 0 }, instant = false): void => commit(settle(zoomAt(live.current, limit(live.current.scale * factor), at)), action, instant);
  const change = (next: ImageTransform, action: ImagePreviewAction): void => commit(settle(next), action);
  const step = 1 + scaleStep;

  const actions: ImagePreviewActions = {
    zoomIn: () => zoom(step, 'zoomIn'),
    zoomOut: () => zoom(1 / step, 'zoomOut'),
    rotateLeft: () => change(turn(live.current, false), 'rotateLeft'),
    rotateRight: () => change(turn(live.current, true), 'rotateRight'),
    flipHorizontal: () => change({ ...live.current, flipX: !live.current.flipX }, 'flipHorizontal'),
    flipVertical: () => change({ ...live.current, flipY: !live.current.flipY }, 'flipVertical'),
    reset: () => commit(initialTransform(minScale, maxScale), 'reset'),
    close: onClose,
    goTo: (index) => {
      if (index !== current && index >= 0 && index < total) onCurrentChange?.(index);
    },
  };

  // Not React's onWheel: its root listener is passive and could not keep the page from scrolling or zooming.
  const onWheel = (event: WheelEvent): void => {
    event.preventDefault();
    if (!wheel || pointers.current.size) return;
    // Lines and pages (Firefox) in px; a trackpad pinch arrives as small deltas with ctrlKey.
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1);
    if (delta) zoom(clamp(Math.exp(-delta * (event.ctrlKey ? 0.01 : 0.002)), 1 / step, step), 'wheel', fromCenter(event), true);
  };
  const latestWheel = useRef(onWheel);
  useLayoutEffect(() => {
    latestWheel.current = onWheel;
  });
  useEffect(() => {
    const el = stage.current;
    const listener = (event: WheelEvent): void => latestWheel.current(event);
    el?.addEventListener('wheel', listener, { passive: false });
    return () => el?.removeEventListener('wheel', listener);
  }, []);

  // Drag with one pointer, pinch with two.
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<Gesture | null>(null);
  // Where the press began and whether it moved: the capture retargets the click to the stage.
  const press = useRef<{ readonly image: boolean; moved: boolean; pinched: boolean }>({ image: true, moved: false, pinched: false });
  const begin = (): void => {
    const [a, b] = [...pointers.current.values()];
    gesture.current = !a ? null : { from: live.current, at: b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : a, distance: b ? Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) : 0 };
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.button !== 0 || pointers.current.size === 2) return;
    if (!pointers.current.size) press.current = { image: event.target !== stage.current, moved: false, pinched: false };
    // Controls of a custom image (a <video>) keep their presses.
    if ((event.target as Element).closest('a,button,input,video,audio')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, fromCenter(event));
    begin();
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, fromCenter(event));
    const g = gesture.current!;
    const [a, b] = [...pointers.current.values()] as [Point, Point?];
    const at = b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : a;
    const dx = at.x - g.at.x;
    const dy = at.y - g.at.y;
    if (b) {
      press.current.moved = press.current.pinched = true;
      const next = zoomAt(g.from, limit((g.from.scale * Math.hypot(a.x - b.x, a.y - b.y)) / g.distance), g.at);
      paint({ ...next, x: next.x + dx, y: next.y + dy }, true);
      return;
    }
    if (!press.current.moved && Math.hypot(dx, dy) < 4) return;
    press.current.moved = true;
    const room = panLimit(g.from, imageSize(), stageSize());
    if (movable && (room.x || room.y)) paint({ ...g.from, x: g.from.x + dx, y: g.from.y + dy }, true);
  };
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>): void => {
    if (!pointers.current.delete(event.pointerId)) return;
    begin();
    // Past an edge, the image springs back.
    if (!pointers.current.size && press.current.moved) change(live.current, press.current.pinched ? 'pinch' : 'move');
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>): void => {
    // The page around the thumbnail (a grid cell, a carousel) does not get the keys of the preview.
    event.stopPropagation();
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if ((event.target as Element).closest('input,textarea,select,[contenteditable]')) return;
    const pan = (x: number, y: number): void => change({ ...live.current, x: live.current.x + x * PAN_STEP, y: live.current.y + y * PAN_STEP }, 'move');
    const horizontal = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (horizontal && total > 1 && !event.shiftKey) actions.goTo(current + (getComputedStyle(event.currentTarget).direction === 'rtl' ? -horizontal : horizontal));
    else if (horizontal) movable && pan(-horizontal, 0);
    else if (event.key === 'ArrowUp') movable && pan(0, 1);
    else if (event.key === 'ArrowDown') movable && pan(0, -1);
    else if (event.key === '+' || event.key === '=') actions.zoomIn();
    else if (event.key === '-') actions.zoomOut();
    else if (event.key === '0') actions.reset();
    else if (event.key === 'r') actions.rotateRight();
    else if (event.key === 'R') actions.rotateLeft();
    else return;
    event.preventDefault();
  };

  const info: ImagePreviewInfo = { image, current, total, transform, actions };
  const img = (
    <img
      key={key}
      ref={load.ref}
      crossOrigin={image.crossOrigin}
      referrerPolicy={image.referrerPolicy}
      sizes={load.fallback ? undefined : image.sizes}
      srcSet={load.fallback ? undefined : image.srcSet}
      src={load.url}
      alt={image.alt ?? ''}
      hidden={load.status === 'error'}
      draggable={false}
      {...part('image')}
      onLoad={load.onLoad}
      onError={load.onError}
    />
  );
  const presses = { ...actions, previous: () => actions.goTo(current - 1), next: () => actions.goTo(current + 1) };
  const command = (name: keyof typeof ICONS, disabled = false): ReactElement => (
    <Command key={name} {...button()} label={text[name]} disabled={disabled} onPress={presses[name]}>
      {name === 'close' && closeIcon ? closeIcon : <Icon name={name} />}
    </Command>
  );
  const icons: ImagePreviewIcons = {
    flipHorizontal: command('flipHorizontal'),
    flipVertical: command('flipVertical'),
    rotateLeft: command('rotateLeft'),
    rotateRight: command('rotateRight'),
    zoomOut: command('zoomOut', transform.scale <= minScale),
    zoomIn: command('zoomIn', transform.scale >= maxScale),
    reset: command('reset'),
    close: command('close'),
    previous: total > 1 ? command('previous', current === 0) : undefined,
    next: total > 1 ? command('next', current === total - 1) : undefined,
  };
  const toolbar = (
    <div {...part('toolbar')}>
      {icons.flipHorizontal}
      {icons.flipVertical}
      {icons.rotateLeft}
      {icons.rotateRight}
      {icons.zoomOut}
      {icons.zoomIn}
      {icons.reset}
    </div>
  );
  return (
    <dialog
      ref={dialog}
      {...part('root')}
      aria-label={image.alt || text.preview}
      data-backdrop={backdrop}
      data-status={load.status}
      data-salmon-overlay=""
      // React events cross the portal: a press in here is not one on the row or card around the thumbnail.
      onClick={stop}
      onDoubleClick={stop}
      onPointerDown={stop}
      onMouseDown={stop}
      onKeyDown={onKeyDown}
    >
      {/* First in the document, so it gets the initial focus. */}
      <Command {...button('close')} label={text.close} onPress={onClose}>
        {closeIcon ?? <Icon name="close" />}
      </Command>
      <div
        ref={stage}
        {...part('stage')}
        data-movable={movable && transform.scale > 1 ? '' : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClick={() => {
          if (dismissible && !press.current.image && !press.current.moved) onClose();
        }}
        onDoubleClick={(event: MouseEvent) => {
          if (!press.current.image) return;
          const fitted = initialTransform(minScale, maxScale).scale;
          if (live.current.scale === fitted) zoom(step, 'doubleClick', fromCenter(event));
          else change({ ...live.current, scale: fitted, x: 0, y: 0 }, 'doubleClick');
        }}
      >
        {renderImage ? renderImage(img, info) : img}
        {load.status === 'error' ? (
          <span {...part('fallback')} {...(image.alt ? { role: 'img', 'aria-label': image.alt } : null)}>
            <BrokenImage alt={image.alt} />
          </span>
        ) : null}
      </div>
      {total > 1 ? (
        <>
          <Command {...button('previous')} label={text.previous} disabled={current === 0} onPress={() => actions.goTo(current - 1)}>
            <Icon name="previous" />
          </Command>
          <Command {...button('next')} label={text.next} disabled={current === total - 1} onPress={() => actions.goTo(current + 1)}>
            <Icon name="next" />
          </Command>
        </>
      ) : null}
      <div {...part('footer')}>
        {total > 1 ? (
          <div {...part('count')} aria-live="polite">
            {renderCount ? renderCount(current + 1, total) : `${current + 1} / ${total}`}
          </div>
        ) : null}
        {renderToolbar ? renderToolbar(toolbar, { ...info, icons }) : toolbar}
      </div>
    </dialog>
  );
}
