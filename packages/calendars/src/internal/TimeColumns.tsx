'use client';

// The hour, minute, second and AM / PM columns of the pickers, in their lazy
// popup chunks: one listbox per unit with the chosen option scrolled to the
// top. Each column is a tab stop; its arrow keys choose, Left and Right move
// between the columns and Enter confirms.

import { useEffect, useMemo, useRef, type KeyboardEvent } from 'react';
import { dayPeriods, numberFormat, type PlainTime, type PlainTimeLike } from '@salmonui/core/internal/dates/index';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { segmentName } from '../date-field/SegmentedField.js';
import type { ChangeSource } from './picker.js';
import { sourceOf } from './picker.js';
import { chooseTime, columnOptions, optionOf, shownNumber, timeColumns, type TimeColumnsConfig, type TimeUnit } from './time-columns.js';
import { stepOption } from './time-list.js';

export interface TimeColumnsProps extends TimeColumnsConfig {
  readonly id: string;
  readonly value: PlainTimeLike | null;
  /** Where the columns start without a value. */
  readonly placeholderValue?: PlainTimeLike | null | undefined;
  readonly isDisabled: (t: PlainTime) => boolean;
  readonly onChange: (t: PlainTime, source: ChangeSource) => void;
  /** The time the option under the pointer would choose, `null` when it leaves. */
  readonly onHover?: ((t: PlainTime | null) => void) | undefined;
  /** Enter in a column. */
  readonly onEnter: () => void;
  /** Names the group of columns. */
  readonly 'aria-label': string;
  /** The first column takes focus when the popup opens. */
  readonly focusFirst?: boolean | undefined;
}

/** Milliseconds without a scroll event after which a scrolled column has stopped. */
const SETTLE = 120;

export function TimeColumns(props: TimeColumnsProps) {
  const { locale, granularity, format, hourCycle, hourStep, minuteStep, secondStep, value, isDisabled } = props;
  const start = value ?? props.placeholderValue ?? null;
  const model = useMemo(() => timeColumns({ locale, granularity, format, hourCycle, hourStep, minuteStep, secondStep }), [locale, granularity, format, hourCycle, hourStep, minuteStep, secondStep]);
  const fieldText = useLocaleText('dateField', undefined);
  const root = useRef<HTMLDivElement | null>(null);
  const names = dayPeriods(locale);
  const digits = numberFormat(locale, 2);
  const hours = numberFormat(locale, model.h12 ? 1 : 2);
  return (
    <div ref={root} role="group" aria-label={props['aria-label']} className="salmon-time-columns" onPointerLeave={() => props.onHover?.(null)}>
      {model.units.map((unit, i) => {
        const all = columnOptions(model, start, unit);
        const disabled = (o: number): boolean => chooseTime(model, isDisabled, disabledBase(value, unit), unit, o) === null;
        return (
          <TimeColumn
            key={unit}
            id={`${props.id}-${unit}`}
            name={segmentName(locale, fieldText, unit)}
            options={props.hideDisabledOptions ? all.filter((o) => !disabled(o)) : all}
            selected={optionOf(value, unit)}
            start={optionOf(start, unit)}
            text={(o) => (unit === 'dayPeriod' ? (names[o] as string) : (unit === 'hour' ? hours : digits).format(shownNumber(model, unit, o)))}
            isDisabled={disabled}
            changeOnScroll={Boolean(props.changeOnScroll)}
            grab={i === 0 && Boolean(props.focusFirst)}
            onChoose={(o, source) => {
              const t = chooseTime(model, isDisabled, value, unit, o);
              if (t) props.onChange(t, source);
            }}
            onHover={(o) => props.onHover?.(chooseTime(model, isDisabled, value, unit, o))}
            onEnter={props.onEnter}
            onMove={(dir) => root.current?.querySelectorAll<HTMLElement>('[role="listbox"]')[i + dir]?.focus()}
          />
        );
      })}
    </div>
  );
}

/** What an option is checked against: an hour is enabled when any of its minutes is, a minute when any second of the chosen hour is. */
const disabledBase = (value: PlainTimeLike | null, unit: TimeUnit): PlainTimeLike | null => (unit === 'hour' || unit === 'dayPeriod' ? null : value);

interface TimeColumnProps {
  readonly id: string;
  readonly name: string;
  readonly options: readonly number[];
  readonly selected: number | null;
  /** The option at the top when the column opens. */
  readonly start: number | null;
  readonly text: (option: number) => string;
  readonly isDisabled: (option: number) => boolean;
  readonly changeOnScroll: boolean;
  readonly grab: boolean;
  readonly onChoose: (option: number, source: ChangeSource) => void;
  readonly onHover: (option: number) => void;
  readonly onEnter: () => void;
  readonly onMove: (dir: 1 | -1) => void;
}

function TimeColumn(props: TimeColumnProps) {
  const { options, selected } = props;
  const list = useRef<HTMLDivElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const at = selected === null ? -1 : options.indexOf(selected);
  const top = props.start === null ? -1 : options.indexOf(props.start);
  const off = options.map(props.isDisabled);
  const height = (): number => list.current?.querySelector<HTMLElement>('[role="option"]')?.offsetHeight || 32;
  const scrollTo = (i: number): void => {
    if (list.current) list.current.scrollTop = i * height();
  };
  // A passive effect: in a bottom sheet the popup is shown by a layout effect of its shell, and a hidden list does not scroll.
  useEffect(() => {
    if (top >= 0) scrollTo(top);
  }, [top, options.length]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const settle = (): void => {
    const el = list.current;
    if (!el) return;
    const i = Math.min(options.length - 1, Math.round(el.scrollTop / height()));
    // Resting at the top option is no choice.
    if (i === top || i < 0) return;
    if (off[i]) scrollTo(Math.max(0, top));
    else props.onChoose(options[i] as number, 'pointer');
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const n = options.length;
    const step = (from: number, delta: number): number => stepOption(n, from, delta, (i) => off[i] as boolean);
    let next = -1;
    if (e.key === 'ArrowDown') next = step(at, 1);
    else if (e.key === 'ArrowUp') next = step(at, -1);
    else if (e.key === 'PageDown') next = step(at, 6);
    else if (e.key === 'PageUp') next = step(at, -6);
    else if (e.key === 'Home') next = step(-1, 1);
    else if (e.key === 'End') next = step(n, -1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
      props.onMove((e.key === 'ArrowRight') !== rtl ? 1 : -1);
    } else if (e.key === 'Enter') props.onEnter();
    else return;
    e.preventDefault();
    e.stopPropagation();
    if (next >= 0 && next < n && next !== at && !off[next]) props.onChoose(options[next] as number, 'keyboard');
  };
  return (
    <div
      ref={list}
      id={props.id}
      role="listbox"
      tabIndex={0}
      aria-label={props.name}
      aria-activedescendant={at >= 0 ? `${props.id}-${selected}` : undefined}
      className="salmon-time-columns__column"
      data-salmon-focus={props.grab ? '' : undefined}
      onKeyDown={onKeyDown}
      onScroll={
        props.changeOnScroll
          ? () => {
              clearTimeout(timer.current);
              timer.current = setTimeout(settle, SETTLE);
            }
          : undefined
      }
    >
      {options.map((o, i) => (
        <div
          key={o}
          id={`${props.id}-${o}`}
          role="option"
          className="salmon-time-columns__option"
          aria-selected={i === at}
          aria-disabled={off[i] || undefined}
          data-selected={i === at ? '' : undefined}
          data-disabled={off[i] ? '' : undefined}
          onPointerEnter={() => props.onHover(o)}
          onClick={(e) => {
            if (!off[i]) props.onChoose(o, sourceOf(e));
          }}
        >
          {props.text(o)}
        </div>
      ))}
    </div>
  );
}
