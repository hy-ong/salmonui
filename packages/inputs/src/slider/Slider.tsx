'use client';

// Slider.
//
// - One visually hidden native `<input type="range">` per thumb carries
//   keyboard focus, `aria-valuetext` and form submission (every thumb
//   submits `name`); the visual thumb follows it.
// - Pointer drags use `internal/pointer-drag.ts`: one rect at pointerdown,
//   rAF-coalesced moves. A drag writes `--salmon-slider-start` /
//   `--salmon-slider-end` (the edges of the fill) on the root,
//   `--salmon-slider-at` on inner thumbs and the native inputs' values; an
//   uncontrolled slider does not re-render until the drag ends.
//   `onValueChange` fires at most once per frame, `onValueCommit` on
//   pointerup and key-up.
// - Positions are values between `min` and `max`; `visual()` turns one into
//   a percentage from the inline start (the bottom of a vertical slider),
//   which `reverse` flips.
// - `marks` add stops to the ones of `step`; `step={null}` leaves only them.
// - An editable slider renders when a thumb is added or removed: the DOM of
//   the thumbs changes.
// - Ticks are markup with percentage positions (no measurement), so the
//   server markup is final.

import { useLayoutEffect, useMemo, useRef, type ChangeEvent, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode, type Ref } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { cx, FieldHelp, FieldLabel, FieldStateContext, useField, useRequiredDescription, type FieldCommonProps, type FieldValidationText } from '../internal/field/field.js';
import { controlSpec, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { formatValidationMessage as fillText } from '@salmonui/core/validation';
import { clamp, fraction1D, keyMove, snapToStep, usePointerDrag, type DragRect } from '@salmonui/core/internal/pointer-drag';

/** One slider value: a number, or an entry of `values`. */
export type SliderScalar = number | string;
/** A single value, a `[start, end]` range, or one ascending value per thumb. */
export type SliderValue = SliderScalar | readonly [SliderScalar, SliderScalar] | readonly SliderScalar[];

/** Second argument of `onValueChange` and `onValueCommit`. */
export interface SliderChangeDetails {
  readonly source: 'pointer' | 'touch' | 'keyboard' | 'api';
  /** `'drag'` (pointer), `'keyboard'` (arrow, Page, Home, End keys), `'input'` (a native input event, e.g. assistive technology), `'add'` / `'remove'` (`editable`) or `'reset'` (form reset). */
  readonly reason: 'drag' | 'keyboard' | 'input' | 'add' | 'remove' | 'reset';
  /** Index of the thumb that moved, was added or was removed; 0 when the whole range moved. */
  readonly thumb: number;
}

/** A stop on the track, at any value. */
export interface SliderMark {
  readonly value: number;
  /** Shown below the track; a press on it selects the value. */
  readonly label?: ReactNode;
  /** Class of the label. */
  readonly className?: string | undefined;
  /** Style of the label. */
  readonly style?: CSSProperties | undefined;
}

/** Tick marks. */
export interface SliderTicks {
  /** Side of the track. Default `'after'`. */
  readonly placement?: 'before' | 'after' | 'both' | 'none' | undefined;
  /** Distance between labelled major ticks. Default 10 (1 with `values`). */
  readonly majorStep?: number | undefined;
  /** Distance between minor ticks. Default 1. */
  readonly minorStep?: number | undefined;
  /** Draws minor ticks between the major ones. Default false. */
  readonly showMinor?: boolean | undefined;
  /** `Intl.NumberFormat` options of the tick labels. Default the slider's `formatOptions`. */
  readonly formatOptions?: Intl.NumberFormatOptions | undefined;
}

/** Argument of `renderTick`. */
export interface SliderTickContext {
  readonly value: SliderScalar;
  /** The formatted label. */
  readonly label: string;
  readonly major: boolean;
  /** Position along the track, 0..100. */
  readonly percent: number;
}

/** The value bubble over each thumb. */
export interface SliderValueLabel {
  /** When the bubble shows. Default `'focus'`: keyboard focus, hover or drag; `'hover'` leaves out the keyboard focus. */
  readonly show?: 'focus' | 'hover' | 'always' | 'never' | undefined;
  /** Above (`'before'`) or below the thumb; start / end for vertical sliders. Default `'before'`. */
  readonly placement?: 'before' | 'after' | undefined;
  readonly formatOptions?: Intl.NumberFormatOptions | undefined;
  /** Bubble text. */
  readonly format?: ((value: SliderScalar) => string) | undefined;
}

/** Thumb bounds inside `min..max`; `startFixed` / `endFixed` lock a thumb. */
export interface SliderLimits {
  readonly minStart?: number | undefined;
  readonly maxStart?: number | undefined;
  readonly minEnd?: number | undefined;
  readonly maxEnd?: number | undefined;
  readonly startFixed?: boolean | undefined;
  readonly endFixed?: boolean | undefined;
}

/** User-visible strings: `start` / `end` name the thumbs of a range slider, `thumb` (`{0}` the number from 1) those of a slider with more. */
export type SliderLocaleText = FieldValidationText & { readonly start?: string; readonly end?: string; readonly thumb?: string };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly slider?: SliderLocaleText | undefined;
  }
}

/** The value type callbacks receive: literals widened (`50` -> `number`). */
export type SliderValueOf<V> = V extends readonly [infer A, infer B] ? readonly [SliderValueOf<A>, SliderValueOf<B>] : V extends readonly (infer A)[] ? readonly SliderValueOf<A>[] : V extends number ? number : V extends string ? string : V;

export interface SliderProps<T extends SliderValue = number> extends FieldCommonProps {
  /** Controlled value: a number (or `values` entry), `[start, end]` for two thumbs, or an ascending array with one value per thumb. */
  readonly value?: T | undefined;
  /** Default `min` (`[min, max]` for a range is chosen by passing a tuple). */
  readonly defaultValue?: T | undefined;
  /** While the value changes; at most once per animation frame during a drag. */
  readonly onValueChange?: ((value: SliderValueOf<T>, details: SliderChangeDetails) => void) | undefined;
  /** When a drag ends (pointerup) or a key is released. */
  readonly onValueCommit?: ((value: SliderValueOf<T>, details: SliderChangeDetails) => void) | undefined;
  /** Default 0. */
  readonly min?: number | undefined;
  /** Default 100. */
  readonly max?: number | undefined;
  /** Default 1; `null` stops only at `marks`. */
  readonly step?: number | null | undefined;
  /** PageUp / PageDown distance. Default a tenth of the range rounded to `step` (at least `step`). */
  readonly pageStep?: number | undefined;
  /** Discrete entries; the value is an entry and `min` / `max` / `step` are ignored. */
  readonly values?: readonly SliderScalar[] | undefined;
  /** Smallest distance between the thumbs of a range, in steps. Default 0. */
  readonly minStepsBetweenThumbs?: number | undefined;
  /** Fills the track from `min` to the thumb, or between the first and last thumb. Default `true`. */
  readonly fill?: boolean | undefined;
  /** Stops at any value, drawn as dots with optional labels; ignored with `values`. */
  readonly marks?: readonly (number | SliderMark)[] | undefined;
  /** Draws a dot at every step; above 200 steps, thin lines drawn as one element. */
  readonly dots?: boolean | undefined;
  /** Puts `min` at the end and `max` at the start (`min` at the top when vertical). */
  readonly reverse?: boolean | undefined;
  /** Dragging the fill between two or more thumbs moves them together. */
  readonly draggableRange?: boolean | undefined;
  /** With an array value: a press on the track adds a thumb; dragging one off the track or Delete removes it. */
  readonly editable?: boolean | undefined;
  /** Fewest thumbs of an `editable` slider. Default 1. */
  readonly minThumbs?: number | undefined;
  /** Most thumbs of an `editable` slider. Default no limit. */
  readonly maxThumbs?: number | undefined;
  readonly orientation?: 'horizontal' | 'vertical' | undefined;
  readonly ticks?: SliderTicks | undefined;
  /** Tick content; default the label of major ticks. */
  readonly renderTick?: ((ctx: SliderTickContext) => ReactNode) | undefined;
  /** The value bubble; shown by default, `{ show: 'never' }` turns it off. */
  readonly valueLabel?: SliderValueLabel | undefined;
  /** `Intl.NumberFormat` options of `aria-valuetext` and the default labels. */
  readonly formatOptions?: Intl.NumberFormatOptions | undefined;
  /** Formatting locale. Default `'en-US'`; the host locale is never read. */
  readonly locale?: string | undefined;
  readonly limits?: SliderLimits | undefined;
  readonly name?: string | undefined;
  readonly form?: string | undefined;
  readonly disabled?: boolean | undefined;
  /** Focusable, announced, but not changeable. */
  readonly readOnly?: boolean | undefined;
  readonly localeText?: SliderLocaleText | undefined;
  readonly id?: string | undefined;
  readonly dir?: 'ltr' | 'rtl' | 'auto' | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  /** Part classes: `root` is `className`. */
  readonly classNames?:
    | {
        readonly label?: string;
        readonly control?: string;
        readonly track?: string;
        readonly range?: string;
        readonly thumb?: string;
        readonly valueLabel?: string;
        readonly ticks?: string;
        readonly tick?: string;
        readonly mark?: string;
        readonly description?: string;
        readonly error?: string;
      }
    | undefined;
  /** The root element. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

const NO_DETAILS: SliderChangeDetails = Object.freeze({ source: 'api', reason: 'input', thumb: 0 });
const MAX_TICKS = 1000;
/** Dots with an element each; more are one element with a repeating gradient. */
const MAX_DOTS = 200;
/** Pixels off the track at which a dragged thumb of an `editable` slider is removed. */
const REMOVE_DISTANCE = 100;

const same = (a: readonly number[], b: readonly number[]): boolean => a.length === b.length && a.every((v, i) => v === b[i]);

const formats = new Map<string, Intl.NumberFormat>();
function numberFormat(locale: string, options: Intl.NumberFormatOptions | undefined): Intl.NumberFormat {
  const key = `${locale}|${options ? JSON.stringify(options) : ''}`;
  let nf = formats.get(key);
  if (!nf) {
    nf = new Intl.NumberFormat(locale, options);
    formats.set(key, nf);
  }
  return nf;
}

const percent = (p: number, lo: number, hi: number): number => (hi > lo ? ((p - lo) / (hi - lo)) * 100 : 0);
/** Percentage of `p` from the inline start (the bottom of a vertical slider). */
const visual = (p: number, lo: number, hi: number, reverse: boolean): number => (reverse ? 100 - percent(p, lo, hi) : percent(p, lo, hi));
/** Both edges of the fill: from `min` to the only thumb, or between the first and last. */
const edges = (positions: readonly number[], lo: number, hi: number, reverse: boolean): readonly [number, number] => {
  const a = visual(positions.length > 1 ? positions[0]! : lo, lo, hi, reverse);
  const b = visual(positions[positions.length - 1]!, lo, hi, reverse);
  return reverse ? [b, a] : [a, b];
};
const filled = (stop: number, positions: readonly number[]): boolean => stop <= positions[positions.length - 1]! && (positions.length === 1 || stop >= positions[0]!);
const pct = (n: number): string => `${Math.round(n * 1000) / 1000}%`;

const SLIDER_CONTROL = controlSpec((props) => (props['values'] as readonly SliderScalar[] | undefined)?.[0] ?? props['min'] ?? 0);

/**
 * Slider: one or more thumbs on native range inputs,
 * marks, ticks, value labels, limits, vertical orientation and RTL mirroring.
 * `ref` is the root element.
 */
export function Slider<T extends SliderValue = number>(ownProps: SliderProps<T>): ReactNode {
  const props = useFormControl(ownProps, SLIDER_CONTROL);
  const values = props.values;
  const discrete = values !== undefined && values.length > 0;
  const lo = discrete ? 0 : (props.min ?? 0);
  const hi = discrete ? values.length - 1 : Math.max(props.max ?? 100, lo);
  // 0 with `step={null}`: only the marks are stops.
  const step = discrete ? 1 : props.step === null ? 0 : props.step && props.step > 0 ? props.step : 1;
  const marks: SliderMark[] = discrete
    ? []
    : (props.marks ?? [])
        .map((m) => (typeof m === 'number' ? { value: m } : m))
        .filter((m) => m.value >= lo && m.value <= hi)
        .sort((a, b) => a.value - b.value);
  // Stops besides the steps; without marks `step={null}` leaves the two ends.
  const stops = marks.length > 0 ? marks.map((m) => m.value) : step === 0 ? [lo, hi] : null;
  const reverse = props.reverse === true;
  const orientation = props.orientation ?? 'horizontal';
  const locale = useLocale(props.locale) ?? 'en-US';
  const localeText = useLocaleText('slider', props.localeText);
  const toPos = (v: SliderScalar | undefined): number => (discrete ? Math.max(0, values.indexOf(v as SliderScalar)) : clamp(Number(v ?? lo), lo, hi));
  const fromPos = (p: number): SliderScalar => (discrete ? values[p]! : p);

  const isArray = props.editable === true || Array.isArray(props.value ?? props.defaultValue);
  const initial = useRef<SliderValue>(props.defaultValue ?? fromPos(lo));
  const [stored, setStored] = useControllableState<SliderValue>(props.value, initial.current, undefined, 'Slider value');
  const controlled = props.value !== undefined;
  const toPositions = (v: SliderValue): number[] => (Array.isArray(v) && v.length > 0 ? (v as readonly SliderScalar[]).map(toPos).sort((a, b) => a - b) : [toPos(Array.isArray(v) ? undefined : (v as SliderScalar))]);
  const positions = toPositions(stored);
  const isRange = positions.length > 1;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const setRoot = useMergedRef(props.ref, rootRef);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  /** Thumb to focus once it is rendered (added), or after one was removed. */
  const pendingFocus = useRef<number | null>(null);
  const drag = usePointerDrag();
  /** Positions during a drag or key press (proposal base); null when idle. */
  const live = useRef<number[] | null>(null);
  const keyChanged = useRef<{ thumb: number } | null>(null);
  /** Last keyboard value not yet committed (the render may lag the key-up). */
  const latestPending = useRef<number[] | null>(null);

  // `id` names the root; the native inputs get generated ids.
  const field = useField({ ...props, localeText, id: undefined, value: stored, inputRef, revealOnChange: true });
  // A slider takes no aria-required: the requirement goes into its description.
  const required = useRequiredDescription(field, field.inputProps['aria-required'] === true, localeText);

  const nf = numberFormat(locale, props.formatOptions);
  const valueText = (p: number): string => (discrete ? String(values[p]) : nf.format(p));
  const labelOptions = props.valueLabel?.formatOptions;
  const labelText = (p: number): string => {
    const format = props.valueLabel?.format;
    if (format) return format(fromPos(p));
    if (discrete) return String(values[p]);
    return labelOptions ? numberFormat(locale, labelOptions).format(p) : nf.format(p);
  };

  // Everything the event handlers read, refreshed after each commit.
  const latest = useRef({ props, positions, controlled, lo, hi, step, stops, discrete, isArray, reverse, valueText, labelText, fromPos });
  useLayoutEffect(() => {
    latest.current = { props, positions, controlled, lo, hi, step, stops, discrete, isArray, reverse, valueText, labelText, fromPos };
    if (pendingFocus.current !== null) focusThumb(pendingFocus.current);
    pendingFocus.current = null;
  });

  const inputsOf = (): ArrayLike<HTMLInputElement> => rootRef.current?.querySelectorAll<HTMLInputElement>('.salmon-slider-input') ?? [];
  const focusThumb = (thumb: number): void => inputsOf()[thumb]?.focus({ preventScroll: true });

  const out = (next: readonly number[]): SliderValue => {
    const l = latest.current;
    return l.isArray ? Object.freeze(next.map(l.fromPos)) : l.fromPos(next[0]!);
  };
  const detailsOf = (bound: unknown, source: SliderChangeDetails['source'], reason: SliderChangeDetails['reason'], thumb: number): SliderChangeDetails =>
    bound ? Object.freeze({ source, reason, thumb }) : NO_DETAILS;

  /** The nearest stop: a step or a mark. */
  const snap = (p: number): number => {
    const l = latest.current;
    let best = l.step > 0 ? snapToStep(p, l.lo, l.hi, l.step) : l.stops![0]!;
    if (l.stops) for (const stop of l.stops) if (Math.abs(stop - p) < Math.abs(best - p)) best = stop;
    return best;
  };
  /** The next stop from `p` in a direction, when there are marks; else one step further. */
  const advance = (p: number, direction: number): number => {
    const l = latest.current;
    if (!l.stops) return p + direction * l.step;
    let best = direction > 0 ? l.hi : l.lo;
    const consider = (stop: number): void => {
      if ((stop - p) * direction > 0 && (stop - best) * direction < 0) best = stop;
    };
    l.stops.forEach(consider);
    if (l.step > 0) {
      const k = (p - l.lo) / l.step;
      consider(snapToStep(l.lo + (direction > 0 ? Math.floor(k + 1e-9) + 1 : Math.ceil(k - 1e-9) - 1) * l.step, l.lo, l.hi, l.step));
    }
    return best;
  };

  /** The position `p` proposed for `thumb`, after step, bounds, limits, fixed thumbs and the gap to its neighbors. */
  const constrain = (thumb: number, p: number, current: readonly number[]): number => {
    const l = latest.current;
    const lim = l.props.limits;
    const isStart = thumb === 0;
    const isEnd = !isStart && thumb === current.length - 1;
    if (lim && ((isStart && lim.startFixed) || (isEnd && lim.endFixed))) return current[thumb]!;
    let v = snap(p);
    if (lim && !l.discrete) {
      if (isStart) v = clamp(v, lim.minStart ?? l.lo, lim.maxStart ?? l.hi);
      else if (isEnd) v = clamp(v, lim.minEnd ?? l.lo, lim.maxEnd ?? l.hi);
    }
    if (current.length > 1) {
      const gap = Math.max(0, l.props.minStepsBetweenThumbs ?? 0) * l.step;
      // Rounded like the steps: 0.3 - 0.1 is 0.19999999999999998.
      const edge = (n: number): number => (gap ? Number(n.toPrecision(12)) : n);
      if (!isStart) v = Math.max(v, edge(current[thumb - 1]! + gap));
      if (thumb < current.length - 1) v = Math.min(v, edge(current[thumb + 1]! - gap));
      v = clamp(v, l.lo, l.hi);
    }
    return v;
  };

  /** Writes positions to the DOM without React (CSS variables, native values, text). */
  const write = (next: readonly number[]): void => {
    const root = rootRef.current;
    if (!root) return;
    const l = latest.current;
    const inputs = inputsOf();
    // The thumbs of this value are not rendered (added, or an owner that kept its own).
    if (inputs.length !== next.length) return;
    const [start, end] = edges(next, l.lo, l.hi, l.reverse);
    root.style.setProperty('--salmon-slider-start', pct(start));
    root.style.setProperty('--salmon-slider-end', pct(end));
    if (l.props.fill !== false)
      for (const dot of root.querySelectorAll<HTMLElement>('[data-stop]')) dot.toggleAttribute('data-active', filled(Number(dot.dataset['stop']), next));
    const labels = root.querySelectorAll<HTMLElement>('.salmon-slider-value-label');
    const hidden = root.querySelectorAll<HTMLInputElement>('input[type="hidden"]');
    for (let i = 0; i < next.length; i++) {
      const input = inputs[i];
      const p = next[i]!;
      if (input) {
        input.value = String(p);
        input.setAttribute('aria-valuetext', l.valueText(p));
        if (i > 0 && i < next.length - 1) input.parentElement!.style.setProperty('--salmon-slider-at', pct(visual(p, l.lo, l.hi, l.reverse)));
      }
      const label = labels[i];
      if (label) label.textContent = l.labelText(p);
      const h = hidden[i];
      if (h) h.value = String(l.fromPos(p));
    }
  };

  /** Proposes `next`; returns false when nothing moved. */
  const propose = (next: number[], source: SliderChangeDetails['source'], reason: SliderChangeDetails['reason'], thumb: number): boolean => {
    const base = live.current ?? latest.current.positions;
    if (same(next, base)) return false;
    live.current = next;
    const l = latest.current;
    if (!l.controlled) write(next);
    const cb = l.props.onValueChange;
    if (cb) cb(out(next) as SliderValueOf<T>, detailsOf(cb, source, reason, thumb));
    return true;
  };

  /** Ends an interaction: stores the value (uncontrolled) and fires `onValueCommit`. */
  const commit = (source: SliderChangeDetails['source'], reason: SliderChangeDetails['reason'], thumb: number, force = false): void => {
    const final = live.current;
    live.current = null;
    const l = latest.current;
    const changed = final !== null && !same(final, l.positions);
    if (!final || (!changed && !force)) return;
    const value = out(final);
    if (!l.controlled) setStored(value);
    else
      // A controlled owner may keep its value; show what it renders.
      requestAnimationFrame(() => {
        if (!live.current) write(latest.current.positions);
      });
    const cb = l.props.onValueCommit;
    if (cb) cb(value as SliderValueOf<T>, detailsOf(cb, source, reason, thumb));
  };

  const rtl = (): boolean => {
    const root = rootRef.current;
    return root ? getComputedStyle(root).direction === 'rtl' : false;
  };
  const interactive = !props.disabled && !props.readOnly;

  /** Adds or removes a thumb: `onValueChange`, then a render with the new thumbs. */
  const resize = (next: number[], source: SliderChangeDetails['source'], reason: 'add' | 'remove', thumb: number, focus: number): void => {
    if (!propose(next, source, reason, thumb)) return;
    pendingFocus.current = focus;
    if (!latest.current.controlled) setStored(out(next));
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (!interactive || !trackRef.current) return;
    const mirrored = orientation === 'horizontal' && rtl();
    const source = event.pointerType === 'touch' ? 'touch' : 'pointer';
    const target = event.target as Element;
    const mark = target.closest<HTMLElement>('.salmon-slider-mark');
    let thumb = 0;
    // Thumbs on one spot: the first move's direction picks the first or the last of them.
    let undecided: readonly [number, number] | null = null;
    // `draggableRange`: the pressed position and the thumbs at the press.
    let origin: { readonly at: number; readonly positions: readonly number[] } | null = null;
    let removing: Element | null = null;
    const at = (x: number, y: number, rect: DragRect): number => {
      const l = latest.current;
      const f = fraction1D(x, y, rect, orientation, mirrored);
      return l.lo + (l.reverse ? 1 - f : f) * (l.hi - l.lo);
    };
    // An owner that did not take the added thumb.
    const refused = (): boolean => live.current !== null && live.current.length !== latest.current.positions.length;
    const move = (p: number): void => {
      const base = live.current ?? latest.current.positions;
      if (origin) return moveRange(p - origin.at, origin.positions);
      if (undecided) {
        const snapped = snap(p);
        if (snapped === base[undecided[0]]) return;
        thumb = undecided[snapped > base[undecided[0]]! ? 1 : 0];
        undecided = null;
        focusThumb(thumb);
      }
      const next = base.slice();
      next[thumb] = constrain(thumb, p, base);
      propose(next, source, 'drag', thumb);
    };
    const moveRange = (by: number, from: readonly number[]): void => {
      const l = latest.current;
      const lim = l.discrete ? undefined : l.props.limits;
      const first = from[0]!;
      const last = from[from.length - 1]!;
      const low = Math.max(l.lo - first, (lim?.minStart ?? l.lo) - first, (lim?.minEnd ?? l.lo) - last);
      const high = Math.min(l.hi - last, (lim?.maxEnd ?? l.hi) - last, (lim?.maxStart ?? l.hi) - first);
      const offset = clamp(l.stops ? by : snapToStep(by + (l.hi - l.lo), 0, 2 * (l.hi - l.lo), l.step) - (l.hi - l.lo), Math.min(low, 0), Math.max(high, 0));
      propose(
        from.map((v) => (l.stops ? snap(v + offset) : Number((v + offset).toPrecision(12)))),
        source,
        'drag',
        0,
      );
    };
    const session = drag.start(
      event,
      {
        onStart: (e, rect) => {
          rootRef.current?.setAttribute('data-dragging', '');
          const l = latest.current;
          const p = mark ? Number(mark.dataset['stop']) : at(e.clientX, e.clientY, rect);
          const current = l.positions;
          const lim = l.props.limits;
          if (l.props.draggableRange && current.length > 1 && !lim?.startFixed && !lim?.endFixed && target.closest('.salmon-slider-range')) {
            origin = { at: p, positions: current };
            focusThumb(0);
            return;
          }
          if (l.props.editable && current.length < (l.props.maxThumbs ?? Infinity) && !target.closest('.salmon-slider-thumb')) {
            const added = snap(p);
            if (!current.includes(added)) {
              thumb = current.filter((v) => v < added).length;
              resize([...current.slice(0, thumb), added, ...current.slice(thumb)], source, 'add', thumb, thumb);
              return;
            }
          }
          for (let i = 1; i < current.length; i++) if (Math.abs(current[i]! - p) < Math.abs(current[thumb]! - p)) thumb = i;
          const lastOf = current.lastIndexOf(current[thumb]!);
          if (current.length > 1 && lim?.startFixed && thumb === 0) thumb = 1;
          else if (current.length > 1 && lim?.endFixed && lastOf === current.length - 1) thumb = Math.min(thumb, current.length - 2);
          else if (lastOf !== thumb) {
            if (snap(p) === current[thumb]) undecided = [thumb, lastOf];
            else if (p > current[thumb]!) thumb = lastOf;
          }
          focusThumb(thumb);
          move(p);
        },
        onMove: (e, rect) => {
          if (refused()) return;
          const l = latest.current;
          if (l.props.editable && !origin && !undecided && l.positions.length > (l.props.minThumbs ?? 1)) {
            const off = orientation === 'horizontal' ? Math.max(rect.top - e.clientY, e.clientY - rect.top - rect.height) : Math.max(rect.left - e.clientX, e.clientX - rect.left - rect.width);
            const away = off > REMOVE_DISTANCE;
            if (away !== (removing !== null)) {
              removing?.removeAttribute('data-removing');
              removing = away ? (inputsOf()[thumb]?.parentElement ?? null) : null;
              removing?.setAttribute('data-removing', '');
            }
            if (removing) return;
          }
          move(at(e.clientX, e.clientY, rect));
        },
        onEnd: (_e, _rect, canceled) => {
          rootRef.current?.removeAttribute('data-dragging');
          removing?.removeAttribute('data-removing');
          if (refused()) {
            live.current = null;
            return;
          }
          if (removing && !canceled) {
            const base = live.current ?? latest.current.positions;
            resize(
              base.filter((_, i) => i !== thumb),
              source,
              'remove',
              thumb,
              Math.max(0, thumb - 1),
            );
            commit(source, 'remove', thumb, true);
          } else commit(source, 'drag', thumb, true);
        },
      },
      // A press on a mark label selects the mark; its label may be wide.
      { measure: () => trackRef.current!.getBoundingClientRect(), threshold: mark ? 4 : 0 },
    );
    // Keep focus on the native input (focused above) and avoid text selection.
    if (session) event.preventDefault();
  };

  /** Delete / Backspace removes the thumb, Insert adds one halfway to its neighbor. */
  const editByKey = (event: KeyboardEvent, thumb: number): boolean => {
    const l = latest.current;
    const current = l.positions;
    const removes = event.key === 'Delete' || event.key === 'Backspace';
    if (!l.props.editable || (!removes && event.key !== 'Insert')) return false;
    event.preventDefault();
    if (!interactive) return true;
    let next: number[];
    let focus = thumb;
    if (removes) {
      if (current.length <= (l.props.minThumbs ?? 1)) return true;
      next = current.filter((_, i) => i !== thumb);
      focus = Math.min(thumb, next.length - 1);
    } else {
      if (current.length >= (l.props.maxThumbs ?? Infinity)) return true;
      const from = current[thumb]!;
      const after = thumb < current.length - 1 ? current[thumb + 1]! : l.hi;
      // At the very end: halfway back.
      const added = snap((from + (after > from ? after : (current[thumb - 1] ?? l.lo))) / 2);
      if (current.includes(added)) return true;
      focus = current.filter((v) => v < added).length;
      next = [...current.slice(0, focus), added, ...current.slice(focus)];
    }
    const reason = removes ? 'remove' : 'add';
    const index = removes ? thumb : focus;
    resize(next, 'keyboard', reason, index, focus);
    live.current = null;
    const cb = l.props.onValueCommit;
    if (cb) cb(out(next) as SliderValueOf<T>, detailsOf(cb, 'keyboard', reason, index));
    return true;
  };

  const onKeyDown = (thumb: number) => (event: KeyboardEvent<HTMLInputElement>): void => {
    if (editByKey(event, thumb)) return;
    const move = keyMove(event.key, orientation, orientation === 'horizontal' && rtl() !== reverse);
    if (!move) return;
    event.preventDefault();
    if (!interactive) return;
    const l = latest.current;
    const base = live.current ?? l.positions;
    const current = base[thumb]!;
    // A reversed vertical slider grows downward.
    const direction = 'direction' in move ? (move.type === 'step' && orientation === 'vertical' && reverse ? -move.direction : move.direction) : 0;
    const page = l.props.pageStep ?? (l.step > 0 ? Math.max(l.step, snapToStep((l.hi - l.lo) / 10, 0, l.hi - l.lo, l.step)) : 0);
    const target = move.type === 'min' ? l.lo : move.type === 'max' ? l.hi : move.type === 'page' && page > 0 ? current + direction * page : advance(current, direction);
    const next = base.slice();
    next[thumb] = constrain(thumb, target, base);
    if (propose(next, 'keyboard', 'keyboard', thumb)) {
      keyChanged.current = { thumb };
      // Keys re-render (unlike drags): store now so a held key repeats from the new value.
      if (!l.controlled) setStored(out(next));
      live.current = null;
      latestPending.current = next;
    }
  };
  const onKeyUp = (): void => {
    const pending = keyChanged.current;
    if (!pending) return;
    keyChanged.current = null;
    const next = latestPending.current;
    latestPending.current = null;
    const cb = latest.current.props.onValueCommit;
    if (cb && next) cb(out(next) as SliderValueOf<T>, detailsOf(cb, 'keyboard', 'keyboard', pending.thumb));
  };
  const onChange = (thumb: number) => (event: ChangeEvent<HTMLInputElement>): void => {
    // Native increments (assistive technology); keys and drags never reach here.
    if (!interactive) return;
    const base = live.current ?? latest.current.positions;
    const typed = Number(event.currentTarget.value);
    const current = base[thumb]!;
    const next = base.slice();
    // With marks the native step is `any`: move to the next stop in its direction.
    next[thumb] = constrain(thumb, stops && typed !== current ? advance(current, typed > current ? 1 : -1) : typed, base);
    if (propose(next, 'api', 'input', thumb)) commit('api', 'input', thumb);
  };

  useFormReset(inputRef, () => {
    live.current = null;
    // A controlled value belongs to the parent: a form reset leaves it alone.
    if (controlled) return;
    const first = initial.current;
    const next = toPositions(first);
    setStored(first);
    if (same(next, positions)) return;
    const cb = props.onValueChange;
    if (cb) cb(out(next) as SliderValueOf<T>, detailsOf(cb, 'api', 'reset', Math.max(0, next.findIndex((v, i) => v !== positions[i]))));
  });

  const [start, end] = edges(positions, lo, hi, reverse);
  const rootStyle = { ...props.style, '--salmon-slider-start': pct(start), '--salmon-slider-end': pct(end) } as CSSProperties;
  const steps = props.dots && step > 0 ? (hi - lo) / step : 0;
  const isActive = (stop: number): '' | undefined => (props.fill !== false && filled(stop, positions) ? '' : undefined);
  // The dots of the marks and, with `dots`, of the steps.
  const dotList = marks.map((m) => m.value);
  if (steps > 0 && steps <= MAX_DOTS) {
    for (let i = 0; i <= Math.floor(steps + 1e-9); i++) {
      const p = Number((lo + i * step).toPrecision(12));
      if (!dotList.includes(p)) dotList.push(p);
    }
  }
  const labelId = field.labelId;
  const show = props.valueLabel?.show ?? 'focus';
  const placement = props.ticks ? (props.ticks.placement ?? 'after') : 'none';
  const tickList = useMemo(() => (placement === 'none' ? null : buildTicks(lo, hi, discrete, props.ticks!)), [placement, lo, hi, discrete, props.ticks?.majorStep, props.ticks?.minorStep, props.ticks?.showMinor]);
  const tickNf = numberFormat(locale, props.ticks?.formatOptions ?? props.formatOptions);
  const renderTicks = (side: 'before' | 'after', decorative: boolean): ReactNode =>
    tickList ? (
      <div className={cx('salmon-slider-ticks', props.classNames?.ticks)} data-side={side} aria-hidden="true">
        {tickList.map(([p, major]) => {
          const percentAt = visual(p, lo, hi, reverse);
          const label = discrete ? String(values[p]) : tickNf.format(p);
          const content = props.renderTick ? props.renderTick({ value: fromPos(p), label, major, percent: percentAt }) : major ? label : null;
          return (
            <span key={p} className={cx('salmon-slider-tick', props.classNames?.tick)} data-major={major ? '' : undefined} style={{ '--salmon-slider-tick': pct(percentAt) } as CSSProperties}>
              {content != null && content !== false && !decorative ? <span className="salmon-slider-tick-label">{content}</span> : null}
            </span>
          );
        })}
      </div>
    ) : null;

  const thumbNames = !isRange ? null : positions.length === 2 ? [localeText?.start ?? 'Minimum', localeText?.end ?? 'Maximum'] : positions.map((_, i) => fillText(localeText?.thumb ?? 'Value {0}', i + 1));
  const hasLabel = props.label != null && props.label !== false;
  const thumbs = positions.map((p, index) => {
    const id = index === 0 ? field.inputId : `${field.inputId}-${positions.length === 2 ? 'end' : index}`;
    // The edge of the fill the thumb sits on; inner thumbs carry their own position.
    const isInner = index > 0 && index < positions.length - 1;
    const atStart = isRange && index === 0 ? !reverse : reverse;
    return (
      <div
        key={index}
        className={cx('salmon-slider-thumb', props.classNames?.thumb)}
        data-thumb={isInner ? 'inner' : atStart ? 'start' : 'end'}
        style={isInner ? ({ '--salmon-slider-at': pct(visual(p, lo, hi, reverse)) } as CSSProperties) : undefined}
      >
        <input
          ref={index === 0 ? inputRef : undefined}
          type="range"
          className="salmon-slider-input salmon-visually-hidden"
          id={id}
          name={discrete ? undefined : props.name}
          form={props.form}
          min={lo}
          max={hi}
          step={stops ? 'any' : step}
          value={p}
          disabled={props.disabled}
          aria-readonly={props.readOnly ? true : undefined}
          aria-orientation={orientation}
          aria-valuetext={valueText(p)}
          aria-label={thumbNames ? thumbNames[index] : undefined}
          aria-labelledby={thumbNames ? (hasLabel ? `${labelId} ${id}` : undefined) : hasLabel ? labelId : undefined}
          aria-describedby={required.describedBy}
          aria-invalid={field.inputProps['aria-invalid']}
          aria-errormessage={field.inputProps['aria-errormessage']}
          onChange={onChange(index)}
          onKeyDown={onKeyDown(index)}
          onKeyUp={onKeyUp}
          onBlur={field.onBlur}
        />
        {show !== 'never' ? (
          <span className={cx('salmon-slider-value-label', props.classNames?.valueLabel)} data-placement={props.valueLabel?.placement ?? 'before'} aria-hidden="true">
            {labelText(p)}
          </span>
        ) : null}
        {discrete && props.name ? <input type="hidden" name={props.name} form={props.form} value={String(fromPos(p))} disabled={props.disabled} /> : null}
      </div>
    );
  });

  return (
    <FieldStateContext value={field}>
      <div
        ref={setRoot}
        id={props.id}
        dir={props.dir}
        className={cx('salmon-field salmon-slider', props.className)}
        style={rootStyle}
        data-size={props.size ?? 'md'}
        data-orientation={orientation}
        data-range={isRange ? '' : undefined}
        data-fill={props.fill === false ? undefined : ''}
        data-draggable-range={props.draggableRange && isRange ? '' : undefined}
        data-value-label={show}
        data-readonly={props.readOnly ? '' : undefined}
        data-required={field.inputProps['aria-required'] ? '' : undefined}
        {...field.rootProps}
      >
        {hasLabel ? (
          // A `<span>`: each native input is named by aria-labelledby (the thumbs share it).
          <FieldLabel as="span" field={field} className={props.classNames?.label}>
            {props.label}
          </FieldLabel>
        ) : null}
        <div className={cx('salmon-slider-control', props.classNames?.control)} data-ticks={placement} onPointerDown={onPointerDown}>
          {placement === 'before' || placement === 'both' ? renderTicks('before', false) : null}
          <div ref={trackRef} className={cx('salmon-slider-track', props.classNames?.track)} data-salmon-feedback={field.rootProps['data-feedback']}>
            <div className={cx('salmon-slider-range', props.classNames?.range)} />
            {steps > MAX_DOTS ? <div className="salmon-slider-dots" style={{ '--salmon-slider-step': `${100 / steps}%` } as CSSProperties} /> : null}
            {dotList.map((stop) => (
              <span key={stop} className="salmon-slider-dot" data-stop={stop} data-active={isActive(stop)} style={{ '--salmon-slider-tick': pct(visual(stop, lo, hi, reverse)) } as CSSProperties} />
            ))}
            {thumbs}
          </div>
          {marks.some((m) => m.label !== undefined) ? (
            <div className="salmon-slider-marks" aria-hidden="true">
              {marks.map((m) =>
                m.label === undefined ? null : (
                  <span key={m.value} className={cx('salmon-slider-mark', props.classNames?.mark, m.className)} data-stop={m.value} data-active={isActive(m.value)} style={{ ...m.style, '--salmon-slider-tick': pct(visual(m.value, lo, hi, reverse)) } as CSSProperties}>
                    {m.label}
                  </span>
                ),
              )}
            </div>
          ) : null}
          {placement === 'after' || placement === 'both' ? renderTicks('after', false) : null}
        </div>
        {required.part}
        <FieldHelp field={field} description={props.description} classNames={props.classNames} />
      </div>
    </FieldStateContext>
  );
}

/** `[position, major]` pairs from `lo` to `hi`. */
function buildTicks(lo: number, hi: number, discrete: boolean, ticks: SliderTicks): [number, boolean][] {
  const major = ticks.majorStep && ticks.majorStep > 0 ? ticks.majorStep : discrete ? 1 : 10;
  const minor = ticks.minorStep && ticks.minorStep > 0 ? ticks.minorStep : 1;
  let unit = ticks.showMinor ? Math.min(minor, major) : major;
  if ((hi - lo) / unit > MAX_TICKS) unit = major;
  if ((hi - lo) / unit > MAX_TICKS) unit = (hi - lo) / MAX_TICKS;
  const out: [number, boolean][] = [];
  const count = Math.floor((hi - lo) / unit + 1e-9);
  for (let i = 0; i <= count; i++) {
    const p = Number((lo + i * unit).toPrecision(12));
    const k = (p - lo) / major;
    out.push([p, Math.abs(k - Math.round(k)) < 1e-9]);
  }
  if (out.length && out[out.length - 1]![0] < hi) {
    const k = (hi - lo) / major;
    out.push([hi, Math.abs(k - Math.round(k)) < 1e-9]);
  }
  return out;
}
