'use client';

import { useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { clamp, fraction1D, keyMove, usePointerDrag } from '@salmonui/core/internal/pointer-drag';
import { isRtl } from './color.js';
import { colorAt, type GradientStop } from './gradient.js';

/** What caused a stop change. */
export type GradientStopReason = 'drag' | 'keyboard' | 'add' | 'remove';
/** The input device of a stop change. */
export type GradientStopSource = 'pointer' | 'touch' | 'keyboard';

export interface GradientStopsProps {
  readonly stops: readonly GradientStop[];
  /** Index of the stop being edited. */
  readonly active: number;
  readonly onActiveChange: (index: number) => void;
  readonly onChange: (stops: readonly GradientStop[], active: number, reason: GradientStopReason, source: GradientStopSource) => void;
  /** The end of an interaction: drag release, key press or removal. */
  readonly onCommit: () => void;
  readonly disabled?: boolean | undefined;
  /** Accessible name of the group. */
  readonly label: string;
  /** Accessible name of one stop. */
  readonly stopLabel: (index: number) => string;
}

/** Moves stop `index` to `percent`, keeping the list ordered; ties keep their side. */
function moveStop(stops: readonly GradientStop[], index: number, percent: number): { readonly stops: readonly GradientStop[]; readonly index: number } {
  const stop = stops[index];
  if (!stop || stop.percent === percent) return { stops, index };
  const next = stops.filter((_, i) => i !== index);
  const at = next.filter((s, i) => s.percent < percent || (s.percent === percent && i < index)).length;
  next.splice(at, 0, { color: stop.color, percent });
  return { stops: next, index: at };
}

/** The stops of a gradient on a horizontal track, one APG slider each. Controlled. */
export function GradientStops(props: GradientStopsProps): ReactNode {
  const { stops, active, disabled } = props;
  const drag = usePointerDrag();
  const rootRef = useRef<HTMLDivElement | null>(null);
  // The stop to focus once the reordered or shortened list has rendered.
  const pendingFocus = useRef<number | null>(null);
  // Drag callbacks outlive the render of the press: they call the latest handlers.
  const latest = useRef(props);
  useEffect(() => {
    latest.current = props;
  });
  const focusStop = (index: number): void => rootRef.current?.querySelector<HTMLElement>(`[data-stop="${index}"]`)?.focus();

  useEffect(() => {
    const index = pendingFocus.current;
    if (index === null) return;
    pendingFocus.current = null;
    focusStop(index);
  });

  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (disabled || !event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    event.preventDefault();
    const source: GradientStopSource = event.pointerType === 'touch' ? 'touch' : 'pointer';
    const rtl = isRtl(event.currentTarget);
    const bounds = event.currentTarget.getBoundingClientRect();
    const percentAt = (x: number, y: number): number => Math.round(fraction1D(x, y, bounds, 'horizontal', rtl) * 100);
    const hit = (event.target as Element).closest<HTMLElement>('[data-stop]')?.dataset['stop'];
    let list = stops;
    let index: number;
    if (hit === undefined) {
      const percent = percentAt(event.clientX, event.clientY);
      const found = stops.findIndex((s) => s.percent > percent);
      index = found < 0 ? stops.length : found;
      list = [...stops.slice(0, index), { color: colorAt(stops, percent), percent }, ...stops.slice(index)];
      props.onChange(list, index, 'add', source);
      // The new stop is not in the DOM yet.
      pendingFocus.current = index;
    } else {
      index = Number(hit);
      props.onActiveChange(index);
      focusStop(index);
    }
    let changed = hit === undefined;
    drag.start(event, {
      onMove: (e) => {
        const moved = moveStop(list, index, percentAt(e.clientX, e.clientY));
        if (moved.stops === list) return;
        if (moved.index !== index) pendingFocus.current = moved.index;
        list = moved.stops;
        index = moved.index;
        changed = true;
        latest.current.onChange(list, index, 'drag', source);
      },
      onEnd: () => {
        if (changed) latest.current.onCommit();
      },
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>, index: number): void => {
    const stop = stops[index];
    if (disabled || !stop) return;
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      if (stops.length <= 2) return;
      const next = stops.filter((_, i) => i !== index);
      const neighbor = Math.min(index, next.length - 1);
      pendingFocus.current = neighbor;
      props.onChange(next, neighbor, 'remove', 'keyboard');
      props.onCommit();
      return;
    }
    const move = keyMove(event.key, 'horizontal', isRtl(event.currentTarget));
    if (!move) return;
    event.preventDefault();
    let percent: number;
    if (move.type === 'min') percent = 0;
    else if (move.type === 'max') percent = 100;
    else percent = clamp(Math.round(stop.percent) + move.direction * (event.shiftKey || move.type === 'page' ? 10 : 1), 0, 100);
    if (percent === stop.percent) return;
    const moved = moveStop(stops, index, percent);
    if (moved.index !== index) pendingFocus.current = moved.index;
    props.onChange(moved.stops, moved.index, 'keyboard', 'keyboard');
    props.onCommit();
  };

  const list = [...stops]
    .sort((a, b) => a.percent - b.percent)
    .map((s) => `${s.color} ${s.percent}%`)
    .join(', ');

  return (
    <div
      ref={rootRef}
      className="salmon-color-slider-stops"
      role="group"
      aria-label={props.label}
      data-disabled={disabled ? '' : undefined}
      style={{ '--salmon-color-slider-stops-list': list } as CSSProperties}
      onPointerDown={onPointerDown}
    >
      {stops.map((stop, index) => {
        const value = Math.round(stop.percent);
        return (
          <div
            key={index}
            className="salmon-color-slider-stop"
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={props.stopLabel(index)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={value}
            aria-valuetext={`${value}%`}
            aria-disabled={disabled ? true : undefined}
            data-stop={index}
            data-active={index === active ? '' : undefined}
            style={{ '--salmon-color-slider-position': `${stop.percent}%`, '--salmon-color-slider-thumb': stop.color } as CSSProperties}
            onFocus={() => {
              if (index !== active) props.onActiveChange(index);
            }}
            onKeyDown={(event) => onKeyDown(event, index)}
          />
        );
      })}
    </div>
  );
}
