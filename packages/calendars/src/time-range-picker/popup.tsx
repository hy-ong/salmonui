'use client';

// TimeRangePicker popup (lazy chunk): the time columns of the two ends and
// Apply / Cancel. Loaded when idle after mount (TimeRangePicker.tsx).

import { useLayoutEffect, useRef } from 'react';
import type { PlainTime } from '@salmonui/core/internal/dates/index';
import { PickerActions, PickerPopup, type PickerActionsProps, type PickerPopupProps } from '../internal/picker-popup.js';
import type { ChangeSource } from '../internal/picker.js';
import { TimeColumns, type TimeColumnsProps } from '../internal/TimeColumns.js';

export interface TimeRangeEnd {
  readonly side: 'start' | 'end';
  readonly title: string;
  readonly value: PlainTime | null;
  readonly isDisabled: (t: PlainTime) => boolean;
}

export interface TimeRangePickerPopupProps {
  readonly shell: Omit<PickerPopupProps, 'children'>;
  readonly id: string;
  readonly columns: Omit<TimeColumnsProps, 'id' | 'value' | 'isDisabled' | 'onChange' | 'onEnter' | 'aria-label' | 'focusFirst'>;
  /** The enabled ends. */
  readonly ends: readonly TimeRangeEnd[];
  readonly onChange: (side: 'start' | 'end', t: PlainTime, source: ChangeSource) => void;
  readonly onEnter: () => void;
  readonly actions: PickerActionsProps;
}

/** Mounted with the shell, so its effect runs when the columns are in the DOM. */
function RangeBody(props: Omit<TimeRangePickerPopupProps, 'shell'> & { readonly focusOpen: PickerPopupProps['focusOpen'] }) {
  const body = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    // Opened by focusing a field (`openOnFocus`): typing goes on there.
    if (!props.focusOpen.current.opened) body.current?.querySelector<HTMLElement>('[data-salmon-focus]')?.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={body}>
      <div className="salmon-time-range-picker__ends">
        {props.ends.map((end, i) => (
          <div key={end.side} className="salmon-time-range-picker__end-panel">
            <div className="salmon-time-range-picker__title" aria-hidden="true">
              {end.title}
            </div>
            <TimeColumns {...props.columns} id={`${props.id}-${end.side}`} value={end.value} isDisabled={end.isDisabled} onChange={(t, source) => props.onChange(end.side, t, source)} onEnter={props.onEnter} aria-label={end.title} focusFirst={i === 0} />
          </div>
        ))}
      </div>
      <PickerActions {...props.actions} />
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
