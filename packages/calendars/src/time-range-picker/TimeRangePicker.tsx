'use client';

// TimeRangePicker: two segmented `TimeField`s with a separator in one group,
// a trigger, and a popup dialog with the hour / minute columns of both ends
// and Apply / Cancel (`confirm`, default true).

import { useId, useImperativeHandle, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { isInstant, plainTime, toPlainTime, type DateFormat, type PlainTime, type TimeInput } from '@salmonui/core/internal/dates/index';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { TimeField, type TimeFieldProps } from '../date-field/TimeField.js';
import type { FieldChangeDetails } from '../date-field/types.js';
import {
  adornment,
  appearance,
  cx,
  defined,
  domRest,
  fieldReason,
  focusFirst,
  formatText,
  FormValue,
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
  type PickerMessage,
} from '../internal/picker.js';
import { compareTimes } from '../internal/time-list.js';
import type { TimeColumnsOptions } from '../internal/time-columns.js';

type PopupModule = typeof import('./popup.js');
/** The popup (time columns, overlay) is a lazy chunk, preloaded when idle after mount. */
const loadPopup = (): Promise<PopupModule> => import('./popup.js');

/** UI strings of `TimeRangePicker` (`localeText`). */
export interface TimeRangePickerLocaleText {
  readonly chooseRange: PickerMessage;
  readonly startTime: PickerMessage;
  readonly endTime: PickerMessage;
  readonly apply: PickerMessage;
  readonly cancel: PickerMessage;
  readonly clear: PickerMessage;
  /** Validity message for a time before `min`, or an end before the start (`{min}`). */
  readonly rangeUnderflow: PickerMessage;
  /** Validity message for a time after `max`, or a start after a disabled end (`{max}`). */
  readonly rangeOverflow: PickerMessage;
  readonly unavailable: PickerMessage;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly timeRangePicker?: Partial<TimeRangePickerLocaleText> | undefined;
  }
}

export const TIME_RANGE_PICKER_DEFAULT_LOCALE_TEXT: TimeRangePickerLocaleText = Object.freeze({
  chooseRange: 'Choose time',
  startTime: 'Start time',
  endTime: 'End time',
  apply: 'Apply',
  cancel: 'Cancel',
  clear: 'Clear',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  unavailable: 'This time is not available.',
});

export interface TimeRangeValue<T = PlainTime> {
  readonly start: T;
  readonly end: T;
}

/** Second argument of `onValueChange`. */
export interface TimeRangePickerValueChangeDetails {
  readonly source: ChangeSource;
  readonly reason: 'input' | 'option' | 'apply' | 'clear' | 'reset' | 'strict';
  /** The form value: `HH:mm/HH:mm`, with seconds at that granularity (`''` when empty). */
  readonly iso: string;
}

export interface TimeRangePickerProps extends Omit<PickerFieldProps, 'disabled' | 'id' | 'placeholder'>, TimeColumnsOptions {
  readonly value?: TimeRangeValue<TimeInput> | null | undefined;
  readonly defaultValue?: TimeRangeValue<TimeInput> | null | undefined;
  readonly onValueChange?: ((value: TimeRangeValue | null, details: TimeRangePickerValueChangeDetails) => void) | undefined;
  /** Both ends, or `[start, end]`. */
  readonly disabled?: boolean | readonly [boolean, boolean] | undefined;
  /** A string names the field group, `{ start, end }` the two fields. */
  readonly id?: string | { readonly start?: string | undefined; readonly end?: string | undefined } | undefined;
  /** One watermark for the empty range, or one per field. */
  readonly placeholder?: string | readonly [string, string] | undefined;
  readonly min?: TimeInput | null | undefined;
  readonly max?: TimeInput | null | undefined;
  readonly isTimeDisabled?: ((time: PlainTime, end: 'start' | 'end') => boolean) | undefined;
  /** Deepest segment (default `'minute'`). */
  readonly granularity?: 'hour' | 'minute' | 'second' | undefined;
  readonly format?: DateFormat | undefined;
  /** Between the two fields. Default an en dash. */
  readonly separator?: ReactNode | undefined;
  /** Default `true`: reversed ends are swapped on Apply and on blur. `false` keeps an end before its start (overnight). */
  readonly order?: boolean | undefined;
  /** Apply / Cancel in the popup (default `true`); `false` commits once both ends are chosen. */
  readonly confirm?: boolean | undefined;
  /** Form names of the two ends; `name` posts `start/end` instead. */
  readonly startName?: string | undefined;
  readonly endName?: string | undefined;
  readonly localeText?: Partial<TimeRangePickerLocaleText> | undefined;
  readonly ref?: Ref<PickerHandle> | undefined;
}

type Ends = { readonly start: PlainTime | null; readonly end: PlainTime | null };
type Side = 'start' | 'end';
const NO_ENDS: Ends = Object.freeze({ start: null, end: null });

/** A time input in `zone`, down to `granularity` when given; an instant waits for the zone (server render: `null`). */
function timeOf(input: unknown, zone: string | null, granularity?: 'hour' | 'minute' | 'second'): PlainTime | null {
  if (input === null || input === undefined || (isInstant(input) && !zone)) return null;
  const t = toPlainTime(input, zone ?? undefined);
  return t && granularity ? plainTime(t.hour, granularity === 'hour' ? 0 : t.minute, granularity === 'second' ? t.second : 0) : t;
}

function rangeOf(input: TimeRangeValue<TimeInput> | null | undefined, zone: string | null, granularity: 'hour' | 'minute' | 'second'): TimeRangeValue | null {
  if (!input) return null;
  const start = timeOf(input.start, zone, granularity);
  const end = timeOf(input.end, zone, granularity);
  return start && end ? { start, end } : null;
}

const reversed = (r: Ends): boolean => r.start !== null && r.end !== null && compareTimes(r.start, r.end) > 0;

export function TimeRangePicker(ownProps: TimeRangePickerProps) {
  const props = useFormControl(ownProps, NULL_CONTROL, true);
  const locale = useLocale(props.locale) ?? 'en-US';
  const granularity = props.granularity ?? 'minute';
  const zone = useTimeZone(props.timeZone);
  const text = { ...TIME_RANGE_PICKER_DEFAULT_LOCALE_TEXT, ...useLocaleText('timeRangePicker', props.localeText) };
  const [startOff, endOff] = typeof props.disabled === 'object' ? props.disabled : [Boolean(props.disabled), Boolean(props.disabled)];
  const allOff = startOff && endOff;
  const ordered = props.order !== false;
  const swappable = ordered && !startOff && !endOff;
  const confirm = props.confirm !== false;
  // The props the shared picker parts read, with one `disabled` for the whole control.
  const shared: PickerFieldProps = { ...props, disabled: allOff, id: undefined, placeholder: undefined };
  const rootRef = useRef<HTMLDivElement | null>(null);
  const controlRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<HTMLDivElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const focusOpen = useRef<FocusOpenFlags>({ returning: false, opened: false });
  // The range that incomplete or reversed typing replaced, for `strict`.
  const dropped = useRef<TimeRangeValue | null>(null);
  // Form resets remount the fields: a partly typed entry has no value the reset could change.
  const [resets, setResets] = useState(0);
  const baseId = useId();
  const labelId = `${baseId}label`;
  const descriptionId = `${baseId}description`;
  const errorId = `${baseId}error`;
  const warningId = `${baseId}warning`;
  const dialogId = `${baseId}dialog`;
  const firstRef = startOff ? endRef : startRef;

  // `defaultValue` is read once; an instant resolves when the zone does (after hydration without `timeZone`).
  const [defaultInput] = useState(() => props.defaultValue);
  const initial = rangeOf(defaultInput, zone, granularity);
  const controlled = props.value !== undefined;
  // Uncontrolled and untouched (`undefined`): the resolved default.
  const [touched, setStored] = useControllableState<TimeRangeValue | null | undefined, [TimeRangePickerValueChangeDetails]>(controlled ? rangeOf(props.value, zone, granularity) : undefined, undefined, (next, details) => props.onValueChange?.(next ?? null, details), 'value');
  const value = touched === undefined ? initial : touched;
  // Typed or chosen ends while the range is incomplete or reversed.
  const [partial, setPartial] = useState<Ends | null>(null);
  const current: Ends = partial ?? value ?? NO_ENDS;
  // The choice not yet applied; `undefined` shows the fields' ends.
  const [draft, setDraft] = useState<Ends | undefined>(undefined);
  const shown = draft ?? current;
  const min = timeOf(props.min, zone);
  const max = timeOf(props.max, zone);

  const formatter = useMemo(() => {
    const options: Intl.DateTimeFormatOptions = typeof props.format === 'object' ? props.format : { hour: 'numeric', minute: '2-digit', ...(granularity === 'second' ? { second: '2-digit' } : null) };
    return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC', ...(props.hourCycle ? { hourCycle: props.hourCycle } : null) });
  }, [locale, props.format, props.hourCycle, granularity]);
  const format = (t: PlainTime): string => formatter.format(Date.UTC(1970, 0, 1, t.hour, t.minute, t.second));

  const timeValidity = (t: PlainTime, side: Side): string => {
    if (min && compareTimes(t, min) < 0) return formatText(text.rangeUnderflow, { min: format(min) }, locale);
    if (max && compareTimes(t, max) > 0) return formatText(text.rangeOverflow, { max: format(max) }, locale);
    return props.isTimeDisabled?.(t, side) ? formatText(text.unavailable, {}, locale) : '';
  };
  let validity = value ? timeValidity(value.start, 'start') || timeValidity(value.end, 'end') : '';
  // Reversed ends that cannot be swapped (one is disabled) or came from outside.
  if (!validity && value && ordered && reversed(value)) validity = endOff ? formatText(text.rangeOverflow, { max: format(value.end) }, locale) : formatText(text.rangeUnderflow, { min: format(value.start) }, locale);
  const invalid = Boolean(props.invalid) || validity !== '';

  const { open, mode, setOpen } = usePickerOpen(shared, rootRef);
  const [wasOpen, setWasOpen] = useState(false);
  if (open !== wasOpen) {
    setWasOpen(open);
    setDraft(undefined);
  }
  const lazy = useLazyModule(loadPopup, open);
  const isoOfTime = (t: PlainTime): string => {
    const p = (n: number): string => String(n).padStart(2, '0');
    return granularity === 'second' ? `${p(t.hour)}:${p(t.minute)}:${p(t.second)}` : `${p(t.hour)}:${p(t.minute)}`;
  };
  const isoOfRange = (r: TimeRangeValue | null): string => (r ? `${isoOfTime(r.start)}/${isoOfTime(r.end)}` : '');
  const valueIso = isoOfRange(value);
  // A new range from outside replaces the typed ends.
  const [seenIso, setSeenIso] = useState(valueIso);
  if (seenIso !== valueIso) {
    setSeenIso(valueIso);
    if (value && partial) setPartial(null);
  }
  const field = usePickerField(shared, valueIso, invalid, rootRef);
  const commit = (next: TimeRangeValue | null, source: ChangeSource, reason: TimeRangePickerValueChangeDetails['reason']): void => {
    dropped.current = null;
    setPartial(null);
    setDraft(undefined);
    if (isoOfRange(next) === valueIso) return;
    setStored(next, { source, reason, iso: isoOfRange(next) });
  };
  /** Shows ends that make no range yet; the value is empty meanwhile. */
  const showPartial = (ends: Ends, source: ChangeSource): void => {
    setPartial(ends);
    setDraft(undefined);
    if (!value) return;
    dropped.current = value;
    setStored(null, { source, reason: 'input', iso: '' });
  };
  /** Commits complete ends; reversed ones wait for Apply or blur, which swap them. */
  const settle = (ends: Ends, source: ChangeSource, reason: TimeRangePickerValueChangeDetails['reason']): void => {
    if (ends.start && ends.end && !(swappable && reversed(ends))) commit({ start: ends.start, end: ends.end }, source, reason);
    else showPartial(ends, source);
  };
  const onEnd = (side: Side, t: PlainTime | null, details: FieldChangeDetails): void => {
    settle({ ...current, [side]: t }, details.source, fieldReason(details));
  };

  const show = (source: ChangeSource, reason: 'trigger' | 'keyboard' | 'focus' | 'field' | 'api'): void => {
    const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
    returnFocus.current = el && controlRef.current?.contains(el) ? el : null;
    setOpen(true, { source, reason });
  };
  const hide = (source: ChangeSource, reason: 'escape' | 'outside' | 'tab' | 'select' | 'apply' | 'cancel' | 'api' | 'trigger', refocus: boolean): void => {
    focusOpen.current.opened = false;
    setOpen(false, { source, reason });
    const doc = rootRef.current?.ownerDocument;
    const active = doc?.activeElement;
    if (refocus && (!active || active === doc?.body || rootRef.current?.contains(active))) {
      const target = returnFocus.current;
      if (target?.isConnected) target.focus();
      else triggerRef.current?.focus();
    }
  };
  const handle: PickerHandle = {
    get element() {
      return rootRef.current;
    },
    focus: (options) => focusFirst(firstRef.current, options),
    blur: () => {
      const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
      if (el && rootRef.current?.contains(el)) el.blur();
    },
    open: () => show('api', 'api'),
    close: () => hide('api', 'api', false),
  };
  useImperativeHandle(props.ref, () => handle);

  // What the popup offers for one end: `min`, `max`, `isTimeDisabled` and the order against a disabled end.
  const off = (t: PlainTime, side: Side, ends: Ends = shown): boolean => {
    if (timeValidity(t, side)) return true;
    if (!ordered) return false;
    if (side === 'start') return endOff && ends.end !== null && compareTimes(t, ends.end) > 0;
    return startOff && ends.start !== null && compareTimes(t, ends.start) < 0;
  };
  /** The range Apply would commit; `null` while an end is empty or disabled. */
  const applied = (): TimeRangeValue | null => {
    const swap = swappable && reversed(shown);
    const start = swap ? shown.end : shown.start;
    const end = swap ? shown.start : shown.end;
    if (!start || !end) return null;
    if ((!startOff && off(start, 'start', { start, end })) || (!endOff && off(end, 'end', { start, end }))) return null;
    return { start, end };
  };
  const apply = (source: ChangeSource): void => {
    const next = applied();
    if (!next) return;
    commit(next, source, 'apply');
    hide(source, 'apply', true);
  };
  const choose = (side: Side, t: PlainTime, source: ChangeSource): void => {
    const next = { ...shown, [side]: t };
    if (confirm) setDraft(next);
    else settle(next, source, 'option');
  };

  const editable = props.editable !== false;
  // `editable={false}`: a click on the field toggles the popup, unless the focus of the same press just opened it.
  const onFieldClick = (): void => {
    if (focusOpen.current.opened) focusOpen.current.opened = false;
    else if (open) hide('pointer', 'trigger', false);
    else show('pointer', 'field');
  };
  const onControlKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      if (!open) show('keyboard', 'keyboard');
    } else if (open && (e.key === 'Escape' || (e.altKey && e.key === 'ArrowUp'))) {
      e.preventDefault();
      e.stopPropagation();
      hide('keyboard', 'escape', true);
    }
  };
  const onRootFocus = (e: FocusEvent<HTMLDivElement>): void => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    props.onFocus?.(e);
    // Not on the trigger: its click follows the focus and would close the popup again.
    if (props.openOnFocus && !open && !focusOpen.current.returning && !(e.target as Element).classList.contains('salmon-picker__trigger')) {
      show('keyboard', 'focus');
      focusOpen.current.opened = true;
    }
  };
  const onRootBlur = (e: FocusEvent<HTMLDivElement>): void => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    if (partial?.start && partial.end) {
      if (swappable && reversed(partial)) commit({ start: partial.end, end: partial.start }, 'keyboard', 'input');
    } else if (props.strict && partial) {
      // Typing it emptied the value, so the range before it comes back; two emptied fields stay empty.
      commit(partial.start || partial.end ? (value ?? dropped.current) : value, 'keyboard', 'strict');
    }
    props.onBlur?.(e);
    field.blur();
  };

  const empty = current.start === null && current.end === null;
  const describedBy = cx(props['aria-describedby'], props.description ? descriptionId : null, field.message != null ? errorId : null, field.warnings != null ? warningId : null) || undefined;
  const placeholders = typeof props.placeholder === 'object' ? props.placeholder : null;
  const timeField = (side: Side) => {
    const disabled = side === 'start' ? startOff : endOff;
    const isDisabled = props.isTimeDisabled;
    const input = (
      <TimeField
        key={`${side}${resets}`}
        {...(defined({
          id: typeof props.id === 'object' ? props.id[side] : undefined,
          ref: side === 'start' ? startRef : endRef,
          size: 'md',
          className: cx('salmon-picker__field', !placeholders && `salmon-time-range-picker__${side}`),
          'aria-label': formatText(side === 'start' ? text.startTime : text.endTime, {}, locale),
          value: current[side],
          onValueChange: (t: PlainTime | null, details: FieldChangeDetails) => onEnd(side, t ? timeOf(t, null, granularity) : null, details),
          granularity,
          locale,
          format: props.format,
          hourCycle: props.hourCycle,
          min: min ?? undefined,
          max: max ?? undefined,
          isTimeDisabled: isDisabled ? (t: PlainTime) => isDisabled(t, side) : undefined,
          strict: props.strict,
          autoFocus: side === (startOff ? 'end' : 'start') && props.autoFocus && resets === 0,
          disabled,
          readOnly: props.readOnly || !editable,
          invalid: props.invalid || field.failed || (value !== null && ordered && reversed(value)),
          required: field.required,
          'aria-describedby': describedBy,
          onClick: !editable && !disabled && !props.readOnly ? onFieldClick : undefined,
        }) as unknown as TimeFieldProps)}
      />
    );
    if (!placeholders) return input;
    return (
      <span className={cx('salmon-picker__cell', `salmon-time-range-picker__${side}`)}>
        {input}
        {current[side] === null ? (
          <span className="salmon-picker__placeholder" aria-hidden="true">
            {placeholders[side === 'start' ? 0 : 1]}
          </span>
        ) : null}
      </span>
    );
  };
  const onInvalid = (first: boolean, end: HTMLElement | null): void => {
    props.onInvalid?.();
    if (first) focusFirst(end);
  };
  const onReset = (): void => {
    if (controlled) return;
    commit(initial, 'api', 'reset');
    setResets((n) => n + 1);
  };
  const formProps = { form: props.form, required: props.required, validity, onInvalid: (first: boolean) => onInvalid(first, firstRef.current), onReset } as const;
  return (
    <div
      ref={rootRef}
      className={cx('salmon-time-range-picker', 'salmon-picker', props.className)}
      data-salmon-field=""
      style={props.style}
      dir={props.dir}
      data-size={props.size ?? 'md'}
      data-full-width={props.fullWidth ? '' : undefined}
      data-open={open ? '' : undefined}
      data-disabled={allOff ? '' : undefined}
      data-readonly={props.readOnly ? '' : undefined}
      data-invalid={field.bad ? '' : undefined}
      data-empty={empty ? '' : undefined}
      {...appearance(shared)}
      {...field.attrs}
      onPointerDownCapture={() => {
        focusOpen.current.opened = false;
      }}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
    >
      <PickerLabel id={labelId} tooltip={field.tooltip} onClick={() => focusFirst(firstRef.current)}>
        {props.label}
      </PickerLabel>
      <div
        {...domRest(props, PICKER_CALLBACKS)}
        ref={controlRef}
        id={typeof props.id === 'string' ? props.id : undefined}
        role="group"
        className="salmon-picker__control"
        data-salmon-control=""
        aria-label={props['aria-label']}
        aria-labelledby={props['aria-labelledby'] ?? (props.label ? labelId : undefined)}
        onKeyDownCapture={onControlKeyDown}
      >
        {adornment(props.startAdornment, 'start')}
        {timeField('start')}
        <span className="salmon-time-range-picker__separator" aria-hidden="true">
          {props.separator ?? '–'}
        </span>
        {timeField('end')}
        {typeof props.placeholder === 'string' && props.placeholder && empty ? (
          <span className="salmon-picker__placeholder" aria-hidden="true">
            {props.placeholder}
          </span>
        ) : null}
        {adornment(props.endAdornment, 'end')}
        {props.clearable && !empty && !startOff && !endOff && !props.readOnly ? (
          <button
            type="button"
            className="salmon-picker__clear"
            aria-label={formatText(text.clear, {}, locale)}
            tabIndex={-1}
            onClick={(e) => {
              commit(null, sourceOf(e), 'clear');
              props.onClear?.();
              focusFirst(startRef.current);
            }}
          />
        ) : null}
        <button
          ref={triggerRef}
          type="button"
          className="salmon-picker__trigger"
          data-icon="time"
          aria-label={formatText(text.chooseRange, {}, locale)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          disabled={allOff}
          aria-disabled={props.readOnly || undefined}
          onClick={(e) => {
            if (props.readOnly) return;
            if (open) hide(sourceOf(e), 'trigger', true);
            else show(sourceOf(e), 'trigger');
          }}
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
      {props.startName !== undefined || props.endName !== undefined ? (
        <>
          <FormValue {...formProps} disabled={startOff} name={props.startName} value={value ? isoOfTime(value.start) : ''} />
          <FormValue {...formProps} disabled={endOff} name={props.endName} value={value ? isoOfTime(value.end) : ''} validity="" onInvalid={(first) => onInvalid(first, endRef.current)} onReset={undefined} />
        </>
      ) : props.name !== undefined || props.required ? (
        <FormValue {...formProps} disabled={allOff} name={props.name} value={valueIso} />
      ) : null}
      {open && mode && lazy ? (
        <lazy.TimeRangePickerPopup
          shell={{
            ...panelProps(props),
            id: dialogId,
            mode,
            role: 'dialog',
            anchorRef: controlRef,
            insideRef: rootRef,
            focusOpen,
            className: 'salmon-picker__popup salmon-time-range-picker__popup',
            'aria-label': formatText(text.chooseRange, {}, locale),
            onDismiss: (reason) => hide(reason === 'outside' ? 'pointer' : 'keyboard', reason, reason === 'escape'),
          }}
          id={`${dialogId}columns`}
          columns={{
            locale,
            granularity,
            format: props.format,
            hourCycle: props.hourCycle,
            hourStep: props.hourStep,
            minuteStep: props.minuteStep,
            secondStep: props.secondStep,
            hideDisabledOptions: props.hideDisabledOptions,
            changeOnScroll: props.changeOnScroll,
          }}
          ends={(['start', 'end'] as const)
            .filter((side) => !(side === 'start' ? startOff : endOff))
            .map((side) => ({
              side,
              title: formatText(side === 'start' ? text.startTime : text.endTime, {}, locale),
              value: shown[side],
              isDisabled: (t: PlainTime) => off(t, side),
            }))}
          onChange={choose}
          onEnter={() => (confirm ? apply('keyboard') : hide('keyboard', 'select', true))}
          actions={{
            cancel: confirm || mode === 'modal' ? formatText(text.cancel, {}, locale) : undefined,
            apply: confirm ? formatText(text.apply, {}, locale) : undefined,
            applyDisabled: applied() === null,
            onCancel: (source) => hide(source, 'cancel', true),
            onApply: apply,
          }}
        />
      ) : null}
    </div>
  );
}
