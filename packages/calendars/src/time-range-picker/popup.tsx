'use client';

// TimeRangePicker popup (lazy chunk): presets, the time columns of the two ends
// and Now / Cancel / Apply. Loaded when idle after mount (TimeRangePicker.tsx).

import { useLayoutEffect, useRef, useState } from 'react';
import type { PlainTime, TimeInput } from '@salmonui/core/internal/dates/index';
import { PickerActions, PickerFooter, PickerPopup, type PickerActionsProps, type PickerPopupProps } from '../internal/picker-popup.js';
import type { ChangeSource } from '../internal/picker.js';
import { PresetList } from '../internal/PresetList.js';
import { TimeColumns, type TimeColumnsProps } from '../internal/TimeColumns.js';
import { compareTimes } from '../internal/time-list.js';
import type { TimeRangePreset, TimeRangeValue } from './TimeRangePicker.js';

type Ends = TimeRangeValue<PlainTime | null>;

export interface TimeRangeEnd {
  readonly side: 'start' | 'end';
  readonly title: string;
  readonly value: PlainTime | null;
  readonly placeholderValue: PlainTime | null;
  readonly isDisabled: (t: PlainTime) => boolean;
}

export interface TimeRangePickerPopupProps {
  readonly shell: Omit<PickerPopupProps, 'children'>;
  readonly id: string;
  readonly columns: Omit<TimeColumnsProps, 'id' | 'value' | 'placeholderValue' | 'isDisabled' | 'onChange' | 'onEnter' | 'onHover' | 'aria-label' | 'focusFirst'>;
  /** The enabled ends. */
  readonly ends: readonly TimeRangeEnd[];
  readonly onChange: (side: 'start' | 'end', t: PlainTime, source: ChangeSource) => void;
  /** The end the popup opened for: its first column takes focus. */
  readonly side: 'start' | 'end';
  /** The columns of an end took focus. */
  readonly onSide: (side: 'start' | 'end') => void;
  /** The ends under the pointer (`previewValue`); a `null` one shows its value. */
  readonly onHover?: ((range: Ends | null) => void) | undefined;
  readonly onEnter: () => void;
  readonly presets: readonly TimeRangePreset[] | undefined;
  readonly presetsLabel: string;
  /** The ends the columns show. */
  readonly shown: Ends;
  /** The range of a preset; `null` when it cannot be chosen. */
  readonly presetRange: (value: TimeRangeValue<TimeInput>) => Ends | null;
  readonly onPreset: (range: Ends, source: ChangeSource) => void;
  readonly actions: Omit<PickerActionsProps, 'nowDisabled'>;
  /** Read at render: the popup only renders on the client. */
  readonly nowDisabled: () => boolean;
}

const same = (a: PlainTime | null, b: PlainTime | null): boolean => (a && b ? compareTimes(a, b) === 0 : a === b);

/** Mounted with the shell, so its effect runs when the columns are in the DOM. */
function RangeBody(props: Omit<TimeRangePickerPopupProps, 'shell'> & { readonly focusOpen: PickerPopupProps['focusOpen'] }) {
  const body = useRef<HTMLDivElement | null>(null);
  const { onHover } = props;
  const [first] = useState(props.side);
  // Preset functions run once per open, on the client.
  const [presets] = useState(() => (props.presets ?? []).map((p) => ({ label: p.label, range: props.presetRange(typeof p.value === 'function' ? p.value() : p.value) })));
  useLayoutEffect(() => {
    // Opened by focusing a field (`openOnFocus`): typing goes on there.
    if (!props.focusOpen.current.opened) body.current?.querySelector<HTMLElement>('[data-salmon-focus]')?.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={body} className="salmon-time-range-picker__body" data-presets={presets.length ? '' : undefined}>
      <PresetList
        aria-label={props.presetsLabel}
        items={presets.map((p) => ({ label: p.label, selected: p.range !== null && same(p.range.start, props.shown.start) && same(p.range.end, props.shown.end), disabled: p.range === null }))}
        onChoose={(i, source) => {
          const range = presets[i]?.range;
          if (range) props.onPreset(range, source);
        }}
        onHover={onHover && ((i) => onHover(i === null ? null : (presets[i]?.range ?? null)))}
      />
      <div className="salmon-time-range-picker__ends">
        {props.ends.map((end) => (
          <div key={end.side} className="salmon-time-range-picker__end-panel" onFocus={() => props.onSide(end.side)}>
            <div className="salmon-time-range-picker__title" aria-hidden="true">
              {end.title}
            </div>
            <TimeColumns {...props.columns} id={`${props.id}-${end.side}`} value={end.value} placeholderValue={end.placeholderValue} isDisabled={end.isDisabled} onChange={(t, source) => props.onChange(end.side, t, source)} onHover={onHover && ((t) => onHover(t && { start: null, end: null, [end.side]: t }))} onEnter={props.onEnter} aria-label={end.title} focusFirst={end.side === first} />
          </div>
        ))}
      </div>
      <PickerFooter />
      <PickerActions {...props.actions} nowDisabled={props.actions.now !== undefined && props.nowDisabled()} />
    </div>
  );
}

export function TimeRangePickerPopup(props: TimeRangePickerPopupProps) {
  const { shell, ...body } = props;
  return (
    <PickerPopup {...shell}>
      <RangeBody {...body} focusOpen={shell.focusOpen} />
    </PickerPopup>
  );
}
