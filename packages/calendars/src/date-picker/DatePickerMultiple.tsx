'use client';

// DatePicker with `selectionMode="multiple"`: the chosen dates as removable
// tags, a segmented `DateField` that adds the date typed into it, a trigger and
// a popup calendar whose cells toggle dates.

import { useId, useImperativeHandle, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { compare, fieldFormat, segmentText, toPlainDate, type DateFormat, type DateInput, type ParseFn, type PlainDate } from '@salmonui/core/internal/dates/index';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { LIST_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { DateField, type DateFieldProps } from '../date-field/DateField.js';
import {
  adornment,
  appearance,
  cx,
  defined,
  domRest,
  focusFirst,
  formatText,
  FormValue,
  inPicker,
  panelProps,
  PickerLabel,
  PickerWarning,
  PICKER_CALLBACKS,
  sourceOf,
  useLazyModule,
  usePickerField,
  usePickerOpen,
  useTimeZone,
  type ChangeSource,
  type FocusOpenFlags,
  type PickerFieldProps,
  type PickerHandle,
} from '../internal/picker.js';
import { isPeriod, periodFormat, periodSegments, weekSettings } from '../internal/period.js';
import { headerProps, isoOf, valueOf, type PickerCalendarProps } from '../internal/picker-values.js';
import { useFitCount } from './use-fit-count.js';
import { DATE_PICKER_DEFAULT_LOCALE_TEXT, type DatePickerLocaleText, type DatePickerValueChangeDetails, type DatePreset } from './DatePicker.js';

/** One chosen date, passed to `renderTag`. */
export interface DatePickerTagContext {
  readonly date: PlainDate;
  /** The date in the display format: the default content of the tag. */
  readonly label: string;
  /** The picker is disabled or read-only: `remove` does nothing. */
  readonly disabled: boolean;
  remove(): void;
}

export interface DatePickerMultipleProps extends Omit<PickerFieldProps, 'strict' | 'hourCycle' | 'previewValue'>, PickerCalendarProps {
  readonly selectionMode: 'multiple';
  readonly value?: readonly DateInput[] | undefined;
  readonly defaultValue?: readonly DateInput[] | undefined;
  /** The chosen dates in ascending order; `details.iso` joins them with commas, as the form value does. */
  readonly onValueChange?: ((value: PlainDate[], details: DatePickerValueChangeDetails) => void) | undefined;
  readonly granularity?: 'day' | 'week' | 'month' | 'quarter' | 'year' | undefined;
  readonly min?: DateInput | null | undefined;
  readonly max?: DateInput | null | undefined;
  /** Display format of the tags and the typed field. */
  readonly format?: DateFormat | undefined;
  /** Extra patterns accepted when pasting a date. */
  readonly inputFormats?: readonly string[] | undefined;
  /** Custom text parser for paste. */
  readonly parse?: ParseFn | undefined;
  /** Segment seed of the typed field. */
  readonly placeholderValue?: DateInput | null | undefined;
  /** Replaces a tag, its remove button included. */
  readonly renderTag?: ((tag: DatePickerTagContext) => ReactNode) | undefined;
  /** Tags shown before a "+N" (`localeText.moreDates`); `'responsive'` shows the ones that fit on one line. Default: all. */
  readonly maxVisibleValues?: number | 'responsive' | undefined;
  /** Dates to toggle with one click, next to the calendar. */
  readonly presets?: readonly DatePreset[] | undefined;
  /** `true`: choices in the popup wait for Apply. Default `false`. */
  readonly confirm?: boolean | undefined;
  readonly localeText?: Partial<DatePickerLocaleText> | undefined;
  readonly ref?: Ref<PickerHandle> | undefined;
}

type PopupModule = typeof import('./multiple-popup.js');
const loadPopup = (): Promise<PopupModule> => import('./multiple-popup.js');

export function DatePickerMultiple(ownProps: DatePickerMultipleProps) {
  const props = useFormControl(ownProps, LIST_CONTROL, true);
  const locale = useLocale(props.locale) ?? 'en-US';
  const granularity = props.granularity ?? 'day';
  const confirm = props.confirm ?? false;
  const week = weekSettings(locale, props.firstDayOfWeek, props.weekRule);
  const zone = useTimeZone(props.timeZone);
  const text = { ...DATE_PICKER_DEFAULT_LOCALE_TEXT, ...useLocaleText('datePicker', props.localeText) };
  const rootRef = useRef<HTMLDivElement | null>(null);
  const controlRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const tagsRef = useRef<HTMLDivElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const focusOpen = useRef<FocusOpenFlags>({ returning: false, opened: false });
  const baseId = useId();
  const labelId = `${baseId}label`;
  const descriptionId = `${baseId}description`;
  const errorId = `${baseId}error`;
  const warningId = `${baseId}warning`;
  const dialogId = `${baseId}dialog`;

  const enabled = !props.disabled && !props.readOnly;
  const typed = enabled && props.editable !== false;
  // The date being typed, and a key that empties a partly typed field.
  const [entry, setEntry] = useState<PlainDate | null>(null);
  const [entries, setEntries] = useState(0);

  const toValue = (input: unknown): PlainDate | null => valueOf(input, granularity, zone, week.firstDay);
  /** Dates in ascending order, each once. */
  const listOf = (input: readonly unknown[] | undefined): PlainDate[] => {
    const all = (input ?? []).map(toValue).filter((d): d is PlainDate => d !== null);
    return all.sort(compare).filter((d, i) => i === 0 || compare(d, all[i - 1] as PlainDate) !== 0);
  };
  const isoList = (dates: readonly PlainDate[]): string => dates.map((d) => isoOf(d, granularity)).join();
  const [defaultInput] = useState(() => props.defaultValue);
  const initial = listOf(defaultInput);
  const controlled = props.value !== undefined;
  const [touched, setStored] = useControllableState<PlainDate[] | undefined, [DatePickerValueChangeDetails]>(controlled ? listOf(props.value) : undefined, undefined, (next, details) => props.onValueChange?.(next ?? [], details), 'value');
  const value = touched ?? initial;
  const iso = isoList(value);
  const min = toPlainDate(valueOf(props.min, 'day', zone));
  const maxDate = toPlainDate(valueOf(props.max, 'day', zone));

  const spec = isPeriod(granularity) ? periodFormat(granularity, props.format) : fieldFormat(locale, granularity, { format: props.format });
  /** A date as the field of a single picker shows it. */
  const textOf = (d: PlainDate): string => {
    const segments = isPeriod(granularity) ? periodSegments(d, granularity, week) : { year: d.year, month: d.month, day: d.day };
    return spec.segments.map((s) => (s.type === 'literal' ? s.text : segmentText(locale, s, segments, false))).join('');
  };
  const problemOf = (d: PlainDate): string => {
    const low = toValue(min);
    const high = toValue(maxDate);
    if (low && compare(d, low) < 0) return formatText(text.rangeUnderflow, { min: textOf(low) }, locale);
    if (high && compare(d, high) > 0) return formatText(text.rangeOverflow, { max: textOf(high) }, locale);
    return props.isDateDisabled?.(d) ? formatText(text.unavailable, {}, locale) : '';
  };
  const validity = value.map(problemOf).find((m) => m !== '') ?? '';
  const field = usePickerField(props, iso, Boolean(props.invalid) || validity !== '', rootRef, typed ? undefined : '.salmon-picker__trigger');

  const { open, mode, setOpen } = usePickerOpen(props, rootRef);
  const lazy = useLazyModule(loadPopup, open);
  // `confirm`: the dates chosen in the popup until Apply. Opening, closing and any new value drop them.
  const openKey = `${open}/${iso}`;
  const [draft, setDraft] = useState<readonly PlainDate[] | null>(null);
  const [draftKey, setDraftKey] = useState(openKey);
  if (draftKey !== openKey) {
    setDraftKey(openKey);
    setDraft(null);
  }
  const shown = (draftKey === openKey ? draft : null) ?? value;

  const commit = (next: readonly PlainDate[], source: ChangeSource, reason: DatePickerValueChangeDetails['reason']): void => {
    const dates = listOf(next);
    if (isoList(dates) !== iso) setStored(dates, { source, reason, iso: isoList(dates) });
  };
  const show = (source: ChangeSource, reason: 'trigger' | 'keyboard' | 'focus' | 'field' | 'api'): void => {
    const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
    returnFocus.current = el && controlRef.current?.contains(el) ? el : null;
    setOpen(true, { source, reason });
  };
  const hide = (source: ChangeSource, reason: 'escape' | 'outside' | 'tab' | 'apply' | 'cancel' | 'api' | 'trigger', refocus: boolean): void => {
    focusOpen.current.opened = false;
    setOpen(false, { source, reason });
    if (!refocus) return;
    if (returnFocus.current?.isConnected) returnFocus.current.focus();
    else triggerRef.current?.focus();
  };
  /** Focuses the typed field, else the trigger. */
  const focusControl = (options?: FocusOptions): void => (typed ? focusFirst(fieldRef.current, options) : triggerRef.current?.focus(options));
  const remove = (d: PlainDate, source: ChangeSource): void => commit(value.filter((v) => compare(v, d) !== 0), source, 'clear');
  /** Adds a typed date and empties the field; one that cannot be chosen stays in it, invalid. */
  const add = (d: PlainDate): boolean => {
    if (problemOf(d) !== '') return false;
    commit([...value, d], 'keyboard', 'input');
    setEntry(null);
    return true;
  };
  useImperativeHandle(props.ref, () => ({
    get element() {
      return rootRef.current;
    },
    focus: focusControl,
    blur: () => {
      const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
      if (el && inPicker(rootRef.current, dialogId, el)) el.blur();
    },
    open: () => show('api', 'api'),
    close: () => hide('api', 'api', false),
  }));

  const onControlKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) show('keyboard', 'keyboard');
    } else if (open && (e.key === 'Escape' || (e.altKey && e.key === 'ArrowUp'))) {
      e.preventDefault();
      e.stopPropagation();
      hide('keyboard', 'escape', true);
    } else if (fieldRef.current?.contains(e.target as Node)) {
      const last = value.at(-1);
      if (e.key === 'Enter' && entry) {
        if (add(entry)) focusFirst(fieldRef.current);
      } else if (e.key === 'Backspace' && !e.repeat && last && !fieldRef.current.querySelector('[aria-valuenow]')) remove(last, 'keyboard');
      else return;
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const onRootFocus = (e: FocusEvent<HTMLDivElement>): void => {
    if (inPicker(e.currentTarget, dialogId, e.relatedTarget)) return;
    props.onFocus?.(e);
    if (props.openOnFocus && !open && !focusOpen.current.returning) {
      show('keyboard', 'focus');
      focusOpen.current.opened = true;
    }
  };
  const onRootBlur = (e: FocusEvent<HTMLDivElement>): void => {
    if (inPicker(e.currentTarget, dialogId, e.relatedTarget)) return;
    // A complete date is added; anything else typed is dropped.
    if (!(entry && add(entry)) && fieldRef.current?.querySelector('[aria-valuenow]')) {
      setEntry(null);
      setEntries((n) => n + 1);
    }
    props.onBlur?.(e);
    field.blur();
  };
  /** A press on the trigger or the free space of the control, unless the focus of the same press just opened the popup. */
  const toggle = (source: ChangeSource, reason: 'trigger' | 'field'): void => {
    if (props.readOnly || props.disabled) return;
    if (focusOpen.current.opened) focusOpen.current.opened = false;
    else if (open) hide(source, 'trigger', true);
    else show(source, reason);
  };

  const empty = value.length === 0;
  const responsive = props.maxVisibleValues === 'responsive';
  const fit = useFitCount(tagsRef, value.length, `${iso}/${locale}/${props.size}/${typed}/${entries}/${value.map(textOf).join()}`, responsive);
  const max = typeof props.maxVisibleValues === 'number' ? props.maxVisibleValues : fit.count;
  const describedBy = cx(props['aria-describedby'], props.description ? descriptionId : null, field.message != null ? errorId : null, field.warnings != null ? warningId : null) || undefined;
  const dialogName = formatText(text.chooseDate, {}, locale);
  return (
    <div
      ref={rootRef}
      className={cx('salmon-date-picker', 'salmon-picker', props.className)}
      data-salmon-field=""
      style={props.style}
      dir={props.dir}
      data-size={props.size ?? 'md'}
      {...appearance(props)}
      data-full-width={props.fullWidth ? '' : undefined}
      data-open={open ? '' : undefined}
      data-disabled={props.disabled ? '' : undefined}
      data-readonly={props.readOnly ? '' : undefined}
      data-invalid={field.bad ? '' : undefined}
      data-granularity={granularity}
      data-multiple=""
      {...field.attrs}
      onPointerDownCapture={() => {
        focusOpen.current.opened = false;
      }}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
    >
      <PickerLabel id={labelId} tooltip={field.tooltip} onClick={() => focusControl()}>
        {props.label}
      </PickerLabel>
      <div
        {...domRest(props, PICKER_CALLBACKS)}
        ref={controlRef}
        role="group"
        aria-label={props['aria-label']}
        aria-labelledby={props['aria-labelledby'] ?? (props.label ? labelId : undefined)}
        aria-describedby={describedBy}
        className="salmon-picker__control"
        data-salmon-control=""
        data-clearable={props.clearable !== false && enabled ? '' : undefined}
        onKeyDownCapture={onControlKeyDown}
        onClick={(e) => {
          if (!(e.target as Element).closest('button, .salmon-picker__field')) toggle(sourceOf(e), 'field');
        }}
      >
        {adornment(props.startAdornment, 'start')}
        <div ref={tagsRef} className="salmon-date-picker__tags" data-fit-line={responsive ? '' : undefined} style={fit.size === undefined ? undefined : { inlineSize: fit.size }}>
          {empty && props.placeholder ? <span className="salmon-date-picker__watermark">{props.placeholder}</span> : null}
          {empty ? null : (
            <span role="list" className="salmon-date-picker__tag-list">
              {value.slice(0, max).map((d) => {
                const label = textOf(d);
                return (
                  <span key={isoOf(d, 'day')} role="listitem" className={props.renderTag ? undefined : 'salmon-date-picker__tag'} data-fit={responsive ? '' : undefined}>
                    {props.renderTag ? (
                      props.renderTag({ date: d, label, disabled: !enabled, remove: () => enabled && remove(d, 'api') })
                    ) : (
                      <>
                        {label}
                        {enabled ? (
                          <button
                            type="button"
                            className="salmon-picker__clear"
                            aria-label={formatText(text.removeDate, { date: label }, locale)}
                            onClick={(e) => {
                              remove(d, sourceOf(e));
                              focusControl();
                            }}
                          />
                        ) : null}
                      </>
                    )}
                  </span>
                );
              })}
              {value.length > max || fit.measuring ? (
                <span role="listitem" className="salmon-date-picker__tag salmon-date-picker__more" data-fit-more={responsive ? '' : undefined}>
                  {formatText(text.moreDates, { count: value.length > max ? value.length - max : value.length }, locale)}
                </span>
              ) : null}
            </span>
          )}
          {typed ? (
            <DateField
              key={entries}
              {...(defined({
                id: props.id,
                ref: fieldRef,
                className: 'salmon-picker__field',
                value: entry,
                onValueChange: (d: PlainDate | null) => setEntry(d),
                // Typing the last digit adds the date; the next one starts at the first segment.
                onComplete: (d: PlainDate) => add(d) && focusFirst(fieldRef.current),
                granularity,
                firstDayOfWeek: props.firstDayOfWeek,
                weekRule: props.weekRule,
                locale,
                format: props.format,
                inputFormats: props.inputFormats,
                parse: props.parse,
                min: min ?? undefined,
                max: maxDate ?? undefined,
                isDateDisabled: props.isDateDisabled,
                autoFocus: props.autoFocus && entries === 0,
                invalid: field.bad,
                required: field.required,
                placeholderValue: props.placeholderValue ?? undefined,
                'aria-label': props['aria-label'],
                'aria-labelledby': props['aria-labelledby'] ?? (props.label ? labelId : undefined),
                'aria-describedby': describedBy,
              }) as unknown as DateFieldProps)}
            />
          ) : null}
        </div>
        {adornment(props.endAdornment, 'end')}
        {props.clearable !== false && !empty && enabled ? (
          <button
            type="button"
            className="salmon-picker__clear"
            aria-label={formatText(text.clear, {}, locale)}
            tabIndex={-1}
            onClick={(e) => {
              commit([], sourceOf(e), 'clear');
              props.onClear?.();
              focusControl();
            }}
          />
        ) : null}
        <button
          ref={triggerRef}
          id={typed ? undefined : props.id}
          type="button"
          className="salmon-picker__trigger"
          data-icon="calendar"
          aria-label={dialogName}
          aria-describedby={describedBy}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          disabled={props.disabled}
          aria-disabled={props.readOnly || undefined}
          autoFocus={!typed && props.autoFocus}
          onClick={(e) => toggle(sourceOf(e), 'trigger')}
        >
          {props.triggerIcon}
        </button>
      </div>
      {props.description ? (
        <div id={descriptionId} className="salmon-picker__description">
          {props.description}
        </div>
      ) : null}
      {field.message != null ? (
        <div id={errorId} className="salmon-picker__error">
          {field.message}
        </div>
      ) : null}
      <PickerWarning id={warningId}>{field.warnings}</PickerWarning>
      {props.name !== undefined || props.required ? (
        <FormValue
          name={props.name}
          form={props.form}
          value={iso}
          required={props.required}
          disabled={props.disabled}
          validity={validity}
          onInvalid={(first) => {
            props.onInvalid?.();
            if (first) focusControl();
          }}
          onReset={() => {
            setEntry(null);
            setEntries((n) => n + 1);
            if (!controlled) commit(initial, 'api', 'reset');
          }}
        />
      ) : null}
      {open && mode && lazy ? (
        <lazy.DatePickerMultiplePopup
          shell={{ ...panelProps(props), id: dialogId, mode, role: 'dialog', anchorRef: controlRef, insideRef: rootRef, focusOpen, className: 'salmon-picker__popup salmon-date-picker__popup', 'aria-label': dialogName, onDismiss: (reason) => hide(reason === 'outside' ? 'pointer' : 'keyboard', reason, reason === 'escape') }}
          view={props.view}
          defaultView={props.defaultView}
          onViewChange={props.onViewChange}
          focusedValue={props.focusedValue}
          defaultFocusedValue={props.defaultFocusedValue}
          onFocusedValueChange={props.onFocusedValueChange}
          isDateDisabled={props.isDateDisabled}
          renderDay={props.renderDay}
          renderCell={props.renderCell}
          {...headerProps(props)}
          renderAction={props.renderAction}
          getDayProps={props.getDayProps}
          firstDayOfWeek={props.firstDayOfWeek}
          showWeekNumbers={props.showWeekNumbers}
          weekRule={props.weekRule}
          weekdayFormat={props.weekdayFormat}
          calendar={props.calendar}
          showTodayButton={props.showTodayButton}
          showOutsideDays={props.showOutsideDays}
          timeZone={props.timeZone}
          value={shown}
          granularity={granularity}
          min={min}
          max={maxDate}
          locale={locale}
          confirm={confirm}
          presets={props.presets}
          text={text}
          toValue={toValue}
          problemOf={problemOf}
          onChoose={(next, source, reason) => (confirm ? setDraft(listOf(next)) : commit(next, source, reason))}
          onApply={(source) => {
            commit(shown, source, 'apply');
            hide(source, 'apply', true);
          }}
          onCancel={(source) => hide(source, 'cancel', true)}
        />
      ) : null}
    </div>
  );
}
