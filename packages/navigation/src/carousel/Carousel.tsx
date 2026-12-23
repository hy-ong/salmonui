'use client';

// Carousel. The
// track is a native scroll-snap container: swiping, inertia and `peek` are
// CSS; once a scroll settles (`scrollend`, debounced `scroll` fallback)
// `index` follows the slide at the track's center, measured then. Programmatic
// moves call `scrollTo`; there is no JavaScript animation loop. `loop` moves the
// first slides after the last by CSS (`arrange`); vertical, only during a move or a
// drag, so that the wheel and touch pass on to the page at the edge slides. Where that
// leaves an edge slide without a neighbour, `peek` shows a picture of it (`peek.ts`).
// Auto-play, hover and focus pauses live in an effect (no
// React state). SSR places the selected slide with a CSS offset until mount.

import { Children, createContext, Fragment, isValidElement, use, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { DEV, warnOnce } from '@salmonui/core/internal/dev';
import { isRtl } from '@salmonui/core/internal/position';
import { pressSource } from '@salmonui/core/internal/press';
import { pictures, slidesOf } from './slides.js';

/** What moved the carousel. */
export type CarouselChangeSource = 'pointer' | 'keyboard' | 'autoPlay' | 'scroll' | 'api';

export interface CarouselIndexChangeEvent {
  readonly index: number;
  readonly previousIndex: number;
  readonly source: CarouselChangeSource;
}

/** `onBeforeIndexChange` event: `preventDefault()` keeps the current slide. */
export interface CarouselBeforeIndexChangeEvent extends CarouselIndexChangeEvent {
  preventDefault(): void;
  readonly defaultPrevented: boolean;
}

export interface CarouselPlayingChangeEvent {
  readonly source: 'pointer' | 'keyboard' | 'autoPlay' | 'api' | 'reducedMotion';
}

export interface CarouselAutoPlay {
  /** Milliseconds per slide. Default 5000; a slide's `interval` wins. */
  readonly interval?: number | undefined;
  /** Pause while a mouse pointer is over the carousel. Default `true`. */
  readonly pauseOnHover?: boolean | undefined;
}

export type CarouselEffect = 'slide' | 'fade' | 'none';
export type CarouselIndicators = 'dots' | 'dynamic' | 'fraction' | 'progress';
export type CarouselControls = 'visible' | 'hover' | 'hidden';

/** Static texts; every value has a default in `CAROUSEL_DEFAULT_LOCALE_TEXT`. */
export interface CarouselLocaleText {
  /** `aria-roledescription` of the root. */
  readonly carousel: string;
  /** `aria-roledescription` of each slide. */
  readonly slide: string;
  /** Accessible name of a slide ("1 of 5"); `label` is the slide's own label. */
  readonly slideLabel: (index: number, total: number, label?: string) => string;
  readonly previous: string;
  readonly next: string;
  readonly play: string;
  readonly pause: string;
  /** Name of the indicator group. */
  readonly indicators: string;
  readonly indicator: (index: number, total: number, label?: string) => string;
  readonly fraction: (index: number, total: number) => string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly carousel?: Partial<CarouselLocaleText> | undefined;
  }
}

export const CAROUSEL_DEFAULT_LOCALE_TEXT: CarouselLocaleText = Object.freeze({
  carousel: 'carousel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string) => (label ? `${label}, ${index} of ${total}` : `${index} of ${total}`),
  previous: 'Previous slide',
  next: 'Next slide',
  play: 'Start automatic slide show',
  pause: 'Stop automatic slide show',
  indicators: 'Choose slide to display',
  indicator: (index: number, _total: number, label?: string) => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number) => `${index} / ${total}`,
});

/** A click-like event (its `detail` tells keyboard from pointer); omitted means pointer. */
type SourceEvent = { readonly detail?: number; readonly nativeEvent?: unknown } | undefined;

export interface CarouselButtonContext {
  readonly disabled: boolean;
  readonly label: string;
  go(event?: SourceEvent): void;
}

export interface CarouselPlayButtonContext {
  readonly playing: boolean;
  readonly label: string;
  toggle(event?: SourceEvent): void;
}

export interface CarouselIndicatorContext {
  readonly index: number;
  readonly selected: boolean;
  readonly label: string;
  go(event?: SourceEvent): void;
}

/** The `ref` instance. */
export interface CarouselApi {
  readonly element: HTMLElement | null;
  readonly index: number;
  readonly playing: boolean;
  next(): void;
  previous(): void;
  goTo(index: number): void;
  play(): void;
  pause(): void;
}

export interface CarouselProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'draggable'> {
  /** `CarouselSlide` elements. */
  children?: ReactNode;
  /** The slides as data; replaces `children`. */
  items?: readonly CarouselSlideData[] | undefined;
  /** Selected slide (controlled). */
  index?: number | undefined;
  /** Initial slide (uncontrolled). Default 0. */
  defaultIndex?: number | undefined;
  onIndexChange?: ((index: number, event: CarouselIndexChangeEvent) => void) | undefined;
  /** Synchronous; `event.preventDefault()` cancels the change. */
  onBeforeIndexChange?: ((event: CarouselBeforeIndexChangeEvent) => void) | undefined;
  /** Automatic rotation. Default `false`. A play/pause button is always shown while on. */
  autoPlay?: boolean | CarouselAutoPlay | undefined;
  /** Whether auto-play runs (controlled). */
  playing?: boolean | undefined;
  /** Initial `playing`. Default `true` when `autoPlay` is on, unless the user prefers reduced motion. */
  defaultPlaying?: boolean | undefined;
  onPlayingChange?: ((playing: boolean, event: CarouselPlayingChangeEvent) => void) | undefined;
  /** Past the last slide comes the first, in the same direction. Default `true`. */
  loop?: boolean | undefined;
  /** Default `'slide'`; reduced motion behaves as `'none'`. */
  effect?: CarouselEffect | undefined;
  /**
   * `'vertical'` moves the slides up and down. The wheel and touch then stop at the first and the last
   * slide and scroll the page on, also with `loop`. Default `'horizontal'`.
   */
  orientation?: 'horizontal' | 'vertical' | undefined;
  /** Milliseconds of a move. Default: the browser's smooth scroll, or the theme's normal duration with `'fade'`. */
  duration?: number | undefined;
  /** CSS easing of a move, such as `'ease-out'` or `'cubic-bezier(...)'`. */
  easing?: string | undefined;
  /** Ignore buttons, indicators, keys, auto-play and the API while a move runs. Default `false`: they redirect it. */
  waitForAnimation?: boolean | undefined;
  /** The slides can also be dragged with a mouse. Default `false`. */
  draggable?: boolean | undefined;
  /** The height follows the selected slide instead of the tallest one. Default `false`. */
  adaptiveHeight?: boolean | undefined;
  /** Previous and next slides peek in; a string sets the peek width (CSS length). */
  peek?: boolean | string | undefined;
  /** Previous / next buttons. Default `'visible'`; `'hover'` also shows on focus and on touch devices. */
  controls?: CarouselControls | undefined;
  /** Default `'dots'`. */
  indicators?: CarouselIndicators | false | undefined;
  /** Side of the slides the indicators are on. Default `'bottom'`, or `'end'` when vertical. */
  indicatorPlacement?: 'top' | 'bottom' | 'start' | 'end' | undefined;
  renderPreviousButton?: ((ctx: CarouselButtonContext) => ReactNode) | undefined;
  renderNextButton?: ((ctx: CarouselButtonContext) => ReactNode) | undefined;
  renderPlayButton?: ((ctx: CarouselPlayButtonContext) => ReactNode) | undefined;
  /** Replaces each `'dots'` / `'dynamic'` indicator button. */
  renderIndicator?: ((ctx: CarouselIndicatorContext) => ReactNode) | undefined;
  localeText?: Partial<CarouselLocaleText> | undefined;
  ref?: Ref<CarouselApi> | undefined;
}

export interface CarouselSlideProps extends HTMLAttributes<HTMLDivElement> {
  /** Prepended to the "N of M" slide name and used by the indicator name. */
  label?: string | undefined;
  /** Auto-play milliseconds for this slide. */
  interval?: number | undefined;
}

/** One slide of `Carousel items`. */
export interface CarouselSlideData extends Omit<CarouselSlideProps, 'children' | 'content' | 'id'> {
  /** Unique among the slides. */
  readonly id: string | number;
  readonly content?: ReactNode;
}

interface SlideCtx {
  readonly index: number;
  readonly total: number;
  readonly selected: number;
  readonly fade: boolean;
  readonly text: CarouselLocaleText;
}

const SlideContext = createContext<SlideCtx | null>(null);

const freeze = <T extends object>(e: T): T => (DEV ? Object.freeze(e) : e);
const srcOf = (e: SourceEvent): 'pointer' | 'keyboard' => (e && pressSource(e) === 'keyboard' ? 'keyboard' : 'pointer');
const reducedMotion = (el: Element): boolean => !!el.ownerDocument.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const middle = (el: Element, vertical: boolean): number => {
  const r = el.getBoundingClientRect();
  return vertical ? r.top + r.height / 2 : r.left + r.width / 2;
};
const scrollBy = (track: HTMLElement, by: number, vertical: boolean, behavior: ScrollBehavior): void => 
  track.scrollTo(vertical ? { top: track.scrollTop + by, behavior } : { left: track.scrollLeft + by, behavior });

/** How far the track has to scroll to place `slide`: in its center, or with `flow` at its top. */
const distance = (track: HTMLElement, slide: Element, vertical: boolean, flow: boolean): number =>
  flow ? slide.getBoundingClientRect().top - track.getBoundingClientRect().top - parseFloat(getComputedStyle(track).paddingTop) : middle(slide, vertical) - middle(track, vertical);

/** `flow` slides differ in height, so centers do not compare: the slide `offset` pixels under the track's top, or -1. */
function slideAt(track: HTMLElement, offset: number): number {
  return slidesOf(track).findIndex((slide) => {
    const top = distance(track, slide, true, true);
    return top <= offset && top + slide.getBoundingClientRect().height > offset;
  });
}

/** The slide whose center is nearest the track's center, `bias` pixels further on. */
function centered(track: HTMLElement, vertical: boolean, bias = 0): number {
  const c = middle(track, vertical) + bias;
  let best = -1;
  let min = Infinity;
  slidesOf(track).forEach((slide, i) => {
    const d = Math.abs(middle(slide, vertical) - c);
    if (d < min) [min, best] = [d, i];
  });
  return best;
}

const wrap = (track: HTMLElement, count: number): void => {
  slidesOf(track).forEach((el, i) => el.toggleAttribute('data-wrapped', i < count));
  pictures.get(track)?.();
};

/**
 * `loop`: places the first `count` slides after the last one (CSS on
 * `data-wrapped`), so both neighbours of an edge slide are real slides. The
 * scroll offset follows slide `anchor`: nothing moves on screen.
 */
function arrange(track: HTMLElement, count: number, anchor: number, vertical: boolean): void {
  const slides = slidesOf(track);
  const slide = slides[anchor];
  if (!slide) return;
  const before = middle(slide, vertical);
  track.style.setProperty('--salmon-carousel-total', String(slides.length));
  // The length of one round, for slides of different heights.
  if (vertical && count) {
    const gap = parseFloat(getComputedStyle(track).rowGap) || 0;
    track.style.setProperty('--salmon-carousel-round', `${slides.reduce((sum, el) => sum + el.offsetHeight + gap, 0)}px`);
  }
  track.toggleAttribute('data-wrap', count > 0);
  track.removeAttribute('data-turned');
  wrap(track, count);
  const by = middle(slide, vertical) - before;
  if (Math.abs(by) >= 1) scrollBy(track, by, vertical, 'instant');
}

/**
 * Wrapped slides around slide `i` of `n`, so that it has a neighbour on both sides. Of two slides
 * the other one stands after it, with room before it: `turn` brings it there.
 */
const wrappedAt = (i: number, n: number): number => (n < 2 ? 0 : i === n - 1 ? 1 : i === 0 ? 2 : 0);

interface Live {
  index: number;
  total: number;
  playing: boolean;
  go(to: number, source: CarouselChangeSource): boolean;
  setPlaying(playing: boolean, source: CarouselPlayingChangeEvent['source']): void;
  advance(): void;
}

/**
 * Carousel (APG Carousel). `ref` is a `CarouselApi`. Styling hooks:
 * `.salmon-carousel` with `data-effect`, `data-controls`, `data-peek`,
 * `data-orientation`, `data-indicators`, `data-playing`, `data-ready` (after mount); parts `-viewport`, `-track`,
 * `-slide` (`data-active`, `data-position`), `-previous`, `-next`, `-play`,
 * `-indicators` (`data-type`), `-indicator`, `-progress`.
 */
export function Carousel(props: CarouselProps): ReactElement {
  const {
    children,
    items,
    index: indexProp,
    defaultIndex = 0,
    onIndexChange,
    onBeforeIndexChange,
    autoPlay = false,
    playing: playingProp,
    defaultPlaying,
    onPlayingChange,
    loop = true,
    effect = 'slide',
    orientation = 'horizontal',
    duration,
    easing,
    waitForAnimation = false,
    draggable = false,
    adaptiveHeight = false,
    peek = false,
    controls = 'visible',
    indicators = 'dots',
    indicatorPlacement = orientation === 'vertical' ? 'end' : 'bottom',
    renderPreviousButton,
    renderNextButton,
    renderPlayButton,
    renderIndicator,
    localeText,
    className,
    style,
    ref,
    onKeyDown,
    ...rest
  } = props;
  const text = { ...CAROUSEL_DEFAULT_LOCALE_TEXT, ...useLocaleText('carousel', localeText) };
  const slides = items
    ? items.map(({ id, content, ...slide }) => (
        <CarouselSlide key={id} {...slide}>
          {content}
        </CarouselSlide>
      ))
    : (Children.toArray(children).filter(isValidElement) as ReactElement<CarouselSlideProps>[]);
  const total = slides.length;
  const [rawIndex, setIndex] = useControllableState<number, [CarouselIndexChangeEvent]>(indexProp, defaultIndex, onIndexChange, 'Carousel index');
  const index = total ? Math.min(Math.max(0, rawIndex), total - 1) : 0;
  const auto: CarouselAutoPlay | null = autoPlay ? (autoPlay === true ? {} : autoPlay) : null;
  const [playingState, setPlayingState] = useControllableState<boolean, [CarouselPlayingChangeEvent]>(playingProp, defaultPlaying ?? !!auto, onPlayingChange, 'Carousel playing');
  const playing = !!auto && playingState && total > 1;
  const scrolling = effect !== 'fade';
  const vertical = orientation === 'vertical';
  const timed = duration !== undefined || easing !== undefined;
  const interval = slides[index]?.props.interval ?? auto?.interval ?? 5000;
  const pauseOnHover = auto?.pauseOnHover !== false;
  const trackId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const snapped = useRef(-1);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /** The next move goes past the last or the first slide. */
  const wrapping = useRef(false);
  /** What holds the track: its scroll events are not a settled scroll. */
  const phase = useRef<'' | 'glide' | 'drag'>('');
  const busyUntil = useRef(0);
  /** What the track was last placed for. */
  const at = useRef<{ index: number; vertical: boolean } | null>(null);
  const settle = useRef<() => void>(() => {});
  const motion = useRef<typeof import('./motion.js') | null>(null);

  const go = (to: number, source: CarouselChangeSource): boolean => {
    const from = live.current.index;
    if (!total || (source !== 'scroll' && (phase.current === 'drag' || (waitForAnimation && performance.now() < busyUntil.current)))) return false;
    wrapping.current = false;
    let next = to;
    if (next < 0 || next >= total) {
      if (!loop || source === 'scroll') return false;
      next = ((next % total) + total) % total;
      wrapping.current = true;
    }
    if (next === from) return false;
    if (onBeforeIndexChange) {
      let prevented = false;
      onBeforeIndexChange(
        freeze({
          index: next,
          previousIndex: from,
          source,
          preventDefault: () => void (prevented = true),
          get defaultPrevented() {
            return prevented;
          },
        }),
      );
      if (prevented) {
        wrapping.current = false;
        return false;
      }
    }
    setIndex(next, (onIndexChange ? freeze({ index: next, previousIndex: from, source }) : undefined) as CarouselIndexChangeEvent);
    return true;
  };
  const setPlaying = (value: boolean, source: CarouselPlayingChangeEvent['source']): void => setPlayingState(value, (onPlayingChange ? freeze({ source }) : undefined) as CarouselPlayingChangeEvent);
  const live = useRef<Live>({ index, total, playing, go, setPlaying, advance: () => {} });
  useLayoutEffect(() => {
    live.current = {
      index,
      total,
      playing,
      go,
      setPlaying,
      advance: () => (!loop && index >= total - 1 ? setPlaying(false, 'autoPlay') : go(index + 1, 'autoPlay')),
    };
  });

  useImperativeHandle(
    ref,
    () => ({
      get element() {
        return rootRef.current;
      },
      get index() {
        return live.current.index;
      },
      get playing() {
        return live.current.playing;
      },
      next: () => void live.current.go(live.current.index + 1, 'api'),
      previous: () => void live.current.go(live.current.index - 1, 'api'),
      goTo: (i: number) => void live.current.go(i, 'api'),
      play: () => live.current.setPlaying(true, 'api'),
      pause: () => live.current.setPlaying(false, 'api'),
    }),
    [],
  );

  // The track's height: the tallest slide when vertical (the slides then stack in one cell,
  // as before mount), the selected one with `adaptiveHeight`. `flow`: vertical slides that keep
  // their own heights in the track, each placed at its top.
  const flow = vertical && scrolling && adaptiveHeight;
  const column = vertical && scrolling && !flow;
  const measured = column ? -1 : index;
  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    track.style.scrollPaddingBlockStart = '';
    if (!column && !adaptiveHeight) {
      track.style.blockSize = '';
      return;
    }
    const slide = slidesOf(track)[measured];
    const last = slidesOf(track).at(-1);
    const fit = (): void => {
      if (flow) {
        if (!slide?.offsetHeight) return;
        const { paddingTop, paddingBottom } = getComputedStyle(track);
        track.style.blockSize = `${slide.offsetHeight + parseFloat(paddingTop) + parseFloat(paddingBottom)}px`;
        // A percentage would be of the track's height here, and of its width as the padding.
        track.style.scrollPaddingBlockStart = paddingTop;
        track.style.setProperty('--salmon-carousel-last', `${last?.offsetHeight ?? 0}px`);
        // Slides above may have changed their heights.
        const off = distance(track, slide, true, true);
        if (at.current?.index === measured && !phase.current && !busyUntil.current && Math.abs(off) >= 1) scrollBy(track, off, true, 'instant');
        return;
      }
      if (!column) {
        track.style.blockSize = slide?.offsetHeight ? `${slide.offsetHeight}px` : '';
        return;
      }
      const ready = root.hasAttribute('data-ready');
      root.removeAttribute('data-ready');
      track.style.blockSize = '';
      const height = track.offsetHeight;
      if (height) track.style.blockSize = `${height}px`;
      if (!ready) return;
      root.setAttribute('data-ready', '');
      const current = slidesOf(track)[live.current.index];
      if (current) scrollBy(track, middle(current, true) - middle(track, true), true, 'instant');
    };
    fit();
    let width = track.clientWidth;
    const observer = new ResizeObserver(() => {
      if (column && track.clientWidth === width) return;
      width = track.clientWidth;
      fit();
    });
    observer.observe(column || !slide ? track : slide);
    if (flow && last) observer.observe(last);
    if (column) track.addEventListener('load', fit, true);
    return () => {
      observer.disconnect();
      track.removeEventListener('load', fit, true);
    };
  }, [column, flow, adaptiveHeight, measured, total]);

  /** Wrapped slides at rest. Vertical none: past an edge slide the wheel and touch scroll the page. */
  const around = (i: number, n: number): number => (loop && !vertical ? wrappedAt(i, n) : 0);

  // Scrolls to slide `i` and marks the carousel as moving until the settle check.
  const moveTo = (i: number, instant: boolean): void => {
    const track = trackRef.current;
    const slide = track && slidesOf(track)[i];
    if (!slide) return;
    const place = (behavior: ScrollBehavior): void => scrollBy(track, distance(track, slide, vertical, flow), vertical, behavior);
    // Where the track is heading; the settle check measures where it arrived. A check
    // still pending from an earlier scroll would measure this one halfway.
    snapped.current = i;
    clearTimeout(settleTimer.current);
    if (instant || effect === 'none' || reducedMotion(track)) {
      place('instant');
      track.removeAttribute('data-moving');
      arrange(track, around(i, total), i, vertical);
      return;
    }
    if (Math.abs(distance(track, slide, vertical, flow)) < 1) {
      settle.current();
      return;
    }
    // At most this long, should the browser drop the scroll without a `scrollend`.
    busyUntil.current = performance.now() + (duration ?? 1000);
    const m = motion.current;
    if (!m || !timed) {
      // The height changes on the way: snapping would pull at the scroll.
      if (flow) track.setAttribute('data-moving', '');
      place('smooth');
      return;
    }
    phase.current = 'glide';
    track.setAttribute('data-moving', '');
    m.glide(track, slide, () => place('instant'), { vertical, duration: duration ?? 300, easing: easing ?? 'ease' }, () => {
      // A drag took over.
      if (phase.current !== 'glide') return;
      phase.current = '';
      settle.current();
    });
  };
  const move = useRef(moveTo);
  useLayoutEffect(() => {
    move.current = moveTo;
  });

  // Mount and every index change: drop the SSR offset, then scroll the track to the slide.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    root.setAttribute('data-ready', '');
    const from = at.current;
    at.current = { index, vertical };
    const wraps = wrapping.current;
    wrapping.current = false;
    if (!scrolling) {
      if (from && from.index !== index) busyUntil.current = performance.now() + (duration ?? 200);
      return;
    }
    if (!from || from.vertical !== vertical) {
      arrange(track, 0, index, vertical);
      move.current(index, true);
    } else if (snapped.current !== index) {
      const low = Math.min(from.index, index);
      const high = Math.max(from.index, index);
      const count = !loop ? 0 : wraps ? (total > 2 ? 2 : 1) : vertical && !track.hasAttribute('data-wrap') ? 0 : low === 0 && high === 1 && total > 2 ? 2 : low > 0 && high === total - 1 ? 1 : 0;
      arrange(track, count, Math.min(from.index, total - 1), vertical);
      move.current(index, false);
    } else if (!phase.current) {
      arrange(track, around(index, total), index, vertical);
    }
  }, [index, scrolling, effect, vertical, flow, loop, total]);

  // `index` follows the snapped slide once scrolling settles. Measured at that point: an
  // observer's report can arrive after the settle timer under load, and a stale one moved
  // the carousel back to the slide a programmatic scroll just left.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !scrolling) return;
    let touching = false;
    let waiting = false;
    const check = (): void => {
      if (phase.current) return;
      // Without `scrollend`, a finger holding the track still looks like a settled scroll:
      // placing the slides now would pull the track from under it.
      if (touching) {
        waiting = true;
        return;
      }
      busyUntil.current = 0;
      track.removeAttribute('data-moving');
      const s = (snapped.current = flow ? slideAt(track, 2) : centered(track, vertical));
      if (s < 0) return;
      if (s === live.current.index) {
        // A move the user interrupted stopped between two slides, without snapping.
        if (flow && Math.abs(distance(track, slidesOf(track)[s] as Element, true, true)) >= 1) {
          move.current(s, false);
          return;
        }
        arrange(track, around(s, live.current.total), s, vertical);
        return;
      }
      // Committed at once, so the comparison below sees the outcome: a deferred one could run
      // before React rendered the accepted slide and scroll the track back to the old one.
      flushSync(() => live.current.go(s, 'scroll'));
      // Vetoed or a controlled `index` that did not follow: return to the committed slide.
      if (live.current.index !== s) move.current(live.current.index, false);
    };
    const type = 'onscrollend' in track ? 'scrollend' : 'scroll';
    const onScroll = (): void => {
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(check, type === 'scroll' ? 150 : 50);
    };
    settle.current = onScroll;
    const onTouch = (event: TouchEvent): void => {
      touching = event.touches.length > 0;
      if (touching || !waiting) return;
      waiting = false;
      onScroll();
    };
    const touches = ['touchstart', 'touchend', 'touchcancel'] as const;
    for (const t of touches) track.addEventListener(t, onTouch, { passive: true });
    // Placing the wrapped slides scrolls at once; its `scrollend` arrives while the smooth scroll
    // after it runs. A scroll after a `scrollend` is one still running: its own end settles.
    const onMove = (): void => clearTimeout(settleTimer.current);
    if (type === 'scrollend') track.addEventListener('scroll', onMove, { passive: true });
    // `loop` with two slides: the other one goes to the side the user scrolls or drags to.
    const turn = (): void => {
      const i = snapped.current;
      const n = live.current.total;
      const slide = slidesOf(track)[i];
      if (n !== 2 || !slide || !track.hasAttribute('data-wrap') || busyUntil.current || phase.current === 'glide') return;
      const by = distance(track, slide, vertical, flow);
      if (Math.abs(by) < 1) return;
      const back = by > 0 !== (!vertical && isRtl(track));
      if (back) track.toggleAttribute('data-turned', true);
      wrap(track, wrappedAt(i, n) - (back ? 1 : 0));
    };
    if (loop) track.addEventListener('scroll', turn, { passive: true });
    track.addEventListener(type, onScroll, { passive: true });
    return () => {
      clearTimeout(settleTimer.current);
      for (const t of touches) track.removeEventListener(t, onTouch);
      track.removeEventListener('scroll', onMove);
      track.removeEventListener('scroll', turn);
      track.removeEventListener(type, onScroll);
    };
  }, [scrolling, vertical, flow, loop]);

  // Timed moves and mouse dragging come with their own chunk.
  const loadMotion = draggable || (timed && scrolling);
  useEffect(() => {
    const track = trackRef.current;
    if (!loadMotion || !track) return;
    let detach: (() => void) | undefined;
    let gone = false;
    void import('./motion.js').then((m) => {
      if (gone) return;
      motion.current = m;
      if (!draggable) return;
      detach = m.attachDrag(track, {
        vertical,
        fade: !scrolling,
        start: () => {
          const { index: i, total: n } = live.current;
          // Unlike the wheel and touch, a vertical drag also wraps.
          if (vertical && scrolling && loop && !busyUntil.current) arrange(track, wrappedAt(i, n), i, true);
          busyUntil.current = 0;
          phase.current = 'drag';
          track.setAttribute('data-moving', '');
        },
        end: (by) => {
          phase.current = '';
          if (!scrolling) {
            track.removeAttribute('data-moving');
            if (by) live.current.go(live.current.index + (!vertical && isRtl(track) ? -by : by), 'pointer');
            return;
          }
          const size = vertical ? track.clientHeight : track.clientWidth;
          const to = flow ? slideAt(track, by < 0 ? 2 : by > 0 ? (slidesOf(track)[live.current.index] as HTMLElement).offsetHeight - 2 : size / 2) : centered(track, vertical, by * size * 0.4);
          move.current(to < 0 ? live.current.index : to, false);
        },
      });
    });
    return () => {
      gone = true;
      detach?.();
      if (phase.current === 'drag') phase.current = '';
    };
  }, [loadMotion, draggable, vertical, flow, loop, scrolling]);

  // The neighbours of an edge slide where `arrange` cannot place real ones.
  const pictured = loop && !!peek && scrolling && total > 1 && (vertical || total === 2);
  useEffect(() => {
    const track = trackRef.current;
    if (!pictured || !track) return;
    let detach: (() => void) | undefined;
    let gone = false;
    void import('./peek.js').then((m) => {
      if (!gone) detach = m.attachPeek(track, vertical);
    });
    return () => {
      gone = true;
      detach?.();
    };
  }, [pictured, vertical]);

  // Auto-play: one timer; hover (mouse only) and focus within pause it without re-rendering.
  // The pause state is tracked from mount and survives slide changes; only the timer re-arms.
  const pause = useRef<{ hover: boolean; focus: boolean; arm: () => void }>({ hover: false, focus: false, arm: () => {} });
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const p = pause.current;
    // Keyboard focus (`:focus-visible`) pauses, so a mouse click on play does not stop what it started.
    const visible = (el: Element | null): boolean => !!el && root.contains(el) && el.matches(':focus-visible');
    p.focus = visible(root.ownerDocument.activeElement);
    const on = (e: Event): void => {
      if (e.type === 'focusin') p.focus = visible(e.target as Element);
      else if (e.type === 'focusout') p.focus = visible((e as FocusEvent).relatedTarget as Element | null);
      else if ((e as PointerEvent).pointerType === 'mouse') p.hover = e.type === 'pointerenter';
      p.arm();
    };
    const types = ['focusin', 'focusout', 'pointerenter', 'pointerleave'];
    for (const t of types) root.addEventListener(t, on);
    return () => {
      for (const t of types) root.removeEventListener(t, on);
    };
  }, []);
  // A start (the play button clicked under the mouse) is not paused by the hover it began in.
  useEffect(() => {
    if (playing) pause.current.hover = false;
  }, [playing]);
  useEffect(() => {
    if (!playing) return;
    const p = pause.current;
    let timer: ReturnType<typeof setTimeout> | undefined;
    p.arm = () => {
      clearTimeout(timer);
      if (!(pauseOnHover && p.hover) && !p.focus)
        timer = setTimeout(() => {
          live.current.advance();
          // A vetoed change (or a controlled `index` that did not follow) re-runs no effect: try again after the next interval.
          p.arm();
        }, interval);
    };
    p.arm();
    return () => {
      clearTimeout(timer);
      p.arm = () => {};
    };
  }, [playing, index, interval, pauseOnHover]);

  // Reduced motion: auto-play waits for the play button (uncontrolled `playing` only).
  const motionChecked = useRef(false);
  useEffect(() => {
    const root = rootRef.current!;
    if (motionChecked.current) return;
    motionChecked.current = true;
    if (DEV && !rest['aria-label'] && !rest['aria-labelledby']) warnOnce('carousel:name', 'Carousel needs an accessible name: pass aria-label or aria-labelledby.');
    if (autoPlay && playingProp === undefined && defaultPlaying === undefined && reducedMotion(root)) live.current.setPlaying(false, 'reducedMotion');
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target as HTMLElement;
    if (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
    const dir = !vertical && isRtl(event.currentTarget) ? -1 : 1;
    const k = event.key;
    const to = k === (vertical ? 'ArrowDown' : 'ArrowRight') ? index + dir : k === (vertical ? 'ArrowUp' : 'ArrowLeft') ? index - dir : k === 'Home' ? 0 : k === 'End' ? total - 1 : null;
    if (to === null) return;
    event.preventDefault();
    go(to, 'keyboard');
  };

  const multi = total > 1;
  const beside = indicatorPlacement === 'start' || indicatorPlacement === 'end';
  const button = (d: 1 | -1): ReactNode => {
    const ctx: CarouselButtonContext = {
      disabled: !loop && (d < 0 ? index <= 0 : index >= total - 1),
      label: d < 0 ? text.previous : text.next,
      go: (e) => void go(index + d, srcOf(e)),
    };
    const render = d < 0 ? renderPreviousButton : renderNextButton;
    return render ? (
      render(ctx)
    ) : (
      <button type="button" className={d < 0 ? 'salmon-carousel-previous' : 'salmon-carousel-next'} aria-controls={trackId} aria-label={ctx.label} disabled={ctx.disabled} onClick={ctx.go}>
        <span className="salmon-carousel-icon" aria-hidden="true" />
      </button>
    );
  };
  const playCtx: CarouselPlayButtonContext = {
    playing,
    label: playing ? text.pause : text.play,
    toggle: (e) => setPlaying(!playing, srcOf(e)),
  };

  let indicatorNode: ReactNode = null;
  if (indicators && multi) {
    if (indicators === 'fraction' || indicators === 'progress') {
      indicatorNode = (
        <div className="salmon-carousel-indicators" data-type={indicators} aria-hidden="true">
          {indicators === 'fraction' ? text.fraction(index + 1, total) : <div className="salmon-carousel-progress" style={beside ? { blockSize: `${((index + 1) / total) * 100}%` } : { inlineSize: `${((index + 1) / total) * 100}%` }} />}
        </div>
      );
    } else {
      indicatorNode = (
        <div className="salmon-carousel-indicators" data-type={indicators} role="group" aria-label={text.indicators}>
          {slides.map((slide, i) => {
            const ctx: CarouselIndicatorContext = { index: i, selected: i === index, label: text.indicator(i + 1, total, slide.props.label), go: (e) => void go(i, srcOf(e)) };
            return renderIndicator ? (
              <Fragment key={slide.key}>{renderIndicator(ctx)}</Fragment>
            ) : (
              <button key={slide.key} type="button" className="salmon-carousel-indicator" aria-controls={trackId} aria-label={ctx.label} aria-current={ctx.selected || undefined} data-distance={indicators === 'dynamic' ? Math.min(Math.abs(i - index), 3) : undefined} onClick={ctx.go} />
            );
          })}
        </div>
      );
    }
  }

  const rootStyle = { '--salmon-carousel-index': index, ...(typeof peek === 'string' ? { '--salmon-carousel-peek': peek } : null), ...(duration === undefined ? null : { '--salmon-carousel-duration': `${duration}ms` }), ...(easing === undefined ? null : { '--salmon-carousel-easing': easing }), ...style } as CSSProperties;
  return (
    <section
      {...rest}
      ref={rootRef}
      className={className ? `salmon-carousel ${className}` : 'salmon-carousel'}
      style={rootStyle}
      aria-roledescription={text.carousel}
      data-effect={effect}
      data-controls={controls}
      data-orientation={vertical ? 'vertical' : undefined}
      data-indicators={indicatorNode && indicatorPlacement !== 'bottom' ? indicatorPlacement : undefined}
      data-adaptive={adaptiveHeight ? '' : undefined}
      data-draggable={draggable ? '' : undefined}
      data-peek={peek ? '' : undefined}
      data-playing={playing ? '' : undefined}
      onKeyDown={handleKeyDown}
    >
      {indicatorPlacement === 'top' || indicatorPlacement === 'start' ? indicatorNode : null}
      <div className="salmon-carousel-viewport">
        {auto && multi
          ? (renderPlayButton?.(playCtx) ?? (
              <button type="button" className="salmon-carousel-play" aria-controls={trackId} aria-label={playCtx.label} data-playing={playing ? '' : undefined} onClick={playCtx.toggle}>
                <span className="salmon-carousel-icon" aria-hidden="true" />
              </button>
            ))
          : null}
        {controls !== 'hidden' && multi ? (
          <>
            {button(-1)}
            {button(1)}
          </>
        ) : null}
        <div ref={trackRef} id={trackId} className="salmon-carousel-track" aria-live={playing ? 'off' : 'polite'} tabIndex={scrolling ? 0 : undefined} data-pair={total === 2 ? '' : undefined}>
          {slides.map((slide, i) => (
            <SlideContext key={slide.key} value={{ index: i, total, selected: index, fade: !scrolling, text }}>
              {slide}
            </SlideContext>
          ))}
        </div>
      </div>
      {indicatorPlacement === 'bottom' || indicatorPlacement === 'end' ? indicatorNode : null}
    </section>
  );
}

/** One slide: `role="group"`, `aria-roledescription="slide"`, named "N of M". */
export function CarouselSlide(props: CarouselSlideProps): ReactElement {
  const ctx = use(SlideContext);
  const { label, interval: _interval, className, children, ...rest } = props;
  const i = ctx?.index ?? 0;
  const d = i - (ctx?.selected ?? 0);
  const text = ctx?.text ?? CAROUSEL_DEFAULT_LOCALE_TEXT;
  return (
    <div
      {...rest}
      className={className ? `salmon-carousel-slide ${className}` : 'salmon-carousel-slide'}
      role="group"
      aria-roledescription={text.slide}
      aria-label={text.slideLabel(i + 1, ctx?.total ?? 1, label)}
      data-index={i}
      data-active={d === 0 ? '' : undefined}
      data-position={d === -1 ? 'previous' : d === 1 ? 'next' : undefined}
      inert={ctx?.fade && d !== 0 ? true : undefined}
    >
      {children}
    </div>
  );
}
