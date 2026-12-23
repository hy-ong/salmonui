'use client';

// DatePicker popup for `selectionMode="multiple"` (lazy chunk): presets and a
// Calendar whose cells toggle dates. It stays open while dates are chosen.

import { useLayoutEffect, useRef, useState } from 'react';
import { compare, type PlainDate } from '@salmonui/core/internal/dates/index';
import { Calendar, type CalendarMultipleProps } from '../calendar.js';
import { defined, formatText, type ChangeSource, type PickerPanelProps } from '../internal/picker.js';
import { PickerActions, PickerFooter, PickerPopup, type PickerPopupProps } from '../internal/picker-popup.js';
import { headerProps, type PickerCalendarProps } from '../internal/picker-values.js';
import { PresetList } from '../internal/PresetList.js';
import type { DatePickerLocaleText, DatePreset } from './DatePicker.js';

export interface DatePickerMultiplePopupProps extends PickerCalendarProps, Pick<PickerPanelProps, 'renderAction'> {
  readonly shell: Omit<PickerPopupProps, 'children'>;
  readonly value: readonly PlainDate[];
  readonly granularity: 'day' | 'week' | 'month' | 'quarter' | 'year';
  readonly min: PlainDate | null;
  readonly max: PlainDate | null;
  readonly locale: string;
  readonly timeZone?: string | undefined;
  readonly confirm: boolean;
  readonly presets?: readonly DatePreset[] | undefined;
  readonly text: DatePickerLocaleText;
  /** The picker value of an input (`null` when it is no date). */
  readonly toValue: (input: unknown) => PlainDate | null;
  readonly problemOf: (d: PlainDate) => string;
  onChoose(value: readonly PlainDate[], source: ChangeSource, reason: 'calendar' | 'preset'): void;
  onApply(source: ChangeSource): void;
  onCancel(source: ChangeSource): void;
}

function Content(props: Omit<DatePickerMultiplePopupProps, 'shell'> & { readonly modal: boolean }) {
  const { value, locale, text } = props;
  const body = useRef<HTMLDivElement | null>(null);
  // Preset functions run once per open, on the client.
  const [presets] = useState(() => (props.presets ?? []).map((p) => ({ label: p.label, value: props.toValue(typeof p.value === 'function' ? p.value() : p.value) })));
  useLayoutEffect(() => {
    body.current?.querySelector<HTMLElement>('[data-salmon-focus]')?.focus({ preventScroll: true });
  }, []);
  const has = (d: PlainDate): boolean => value.some((v) => compare(v, d) === 0);
  return (
    <div ref={body} className="salmon-date-picker__body" data-presets={presets.length ? '' : undefined}>
      <PresetList
        aria-label={formatText(text.presets, {}, locale)}
        items={presets.map((p) => ({ label: p.label, selected: p.value !== null && has(p.value), disabled: p.value === null || props.problemOf(p.value) !== '' }))}
        onChoose={(i, source) => {
          const d = presets[i]?.value;
          if (d) props.onChoose(has(d) ? value.filter((v) => compare(v, d) !== 0) : [...value, d], source, 'preset');
        }}
      />
      <Calendar
        {...(defined({
          selectionMode: 'multiple',
          disabled: false,
          value,
          onValueChange: (next: PlainDate[], details: { source: 'pointer' | 'keyboard' | 'api' }) => props.onChoose(next, details.source, 'calendar'),
          granularity: props.granularity,
          focusedValue: props.focusedValue,
          defaultFocusedValue: props.defaultFocusedValue,
          onFocusedValueChange: props.onFocusedValueChange,
          view: props.view,
          defaultView: props.defaultView,
          onViewChange: props.onViewChange,
          min: props.min ?? undefined,
          max: props.max ?? undefined,
          isDateDisabled: props.isDateDisabled,
          renderDay: props.renderDay,
          renderCell: props.renderCell,
          ...headerProps(props),
          renderAction: props.renderAction,
          getDayProps: props.getDayProps,
          firstDayOfWeek: props.firstDayOfWeek,
          showWeekNumbers: props.showWeekNumbers,
          weekRule: props.weekRule,
          weekdayFormat: props.weekdayFormat,
          showTodayButton: props.showTodayButton,
          footer: props.showTodayButton ? <PickerFooter /> : undefined,
          showOutsideDays: props.showOutsideDays,
          locale,
          calendar: props.calendar,
          timeZone: props.timeZone,
        }) as unknown as CalendarMultipleProps)}
      />
      {props.showTodayButton ? null : <PickerFooter />}
      <PickerActions
        renderAction={props.renderAction}
        cancel={props.confirm ? formatText(text.cancel, {}, locale) : props.modal ? formatText(text.close, {}, locale) : undefined}
        onCancel={props.onCancel}
        apply={props.confirm ? formatText(text.apply, {}, locale) : undefined}
        onApply={props.onApply}
      />
    </div>
  );
}

/** The popup with its content: the lazy chunk's entry. */
export function DatePickerMultiplePopup(props: DatePickerMultiplePopupProps) {
  const { shell, ...rest } = props;
  return (
    <PickerPopup {...shell}>
      <Content {...rest} modal={shell.mode === 'modal'} />
    </PickerPopup>
  );
}
