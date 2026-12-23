'use client';

// TimePicker: a segmented `TimeField`, a trigger and a popup with either
// hour / minute / second columns (`timePanel="columns"`, a dialog that takes
// focus) or a listbox of times every `step` minutes between `min` and `max`
// (`timePanel="list"`: focus stays in the field, which carries
// `aria-activedescendant` while the list is open).

import { useId, useImperativeHandle, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { isInstant, plainTime, toPlainTime, wallOf, type DateFormat, type PlainTime, type TimeInput } from '@salmonui/core/internal/dates/index';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { TimeField, type TimeFieldProps } from '../date-field/TimeField.js';
import type { FieldChangeDetails } from '../date-field/types.js';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import {
  adornment,
  appearance,
  cx,
  defined,
  fieldReason,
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
  usePreview,
  usePickerField,
  usePickerOpen,
  useTimeZone,
  type ChangeSource,
  type FocusOpenFlags,
  type PickerFieldProps,
  type PickerHandle,
  type PickerMessage,
} from '../internal/picker.js';
import { compareTimes, nearestOption, stepOption, timeListKey, timeOptions, type TimeOptionContext } from '../internal/time-list.js';
import type { TimeColumnsOptions } from '../internal/time-columns.js';

type PopupModule = typeof import('./popup.js');
/** The popup (calendar, time list, overlay) is a lazy chunk, preloaded when idle after mount. */
const loadPopup = (): Promise<PopupModule> => import('./popup.js');


/** UI strings of `TimePicker` (`localeText`). */
export interface TimePickerLocaleText {
  readonly openTimeList: PickerMessage;
  readonly clear: PickerMessage;
  readonly timeList: PickerMessage;
  /** Validity message for a value before `min` (`{min}`). */
  readonly rangeUnderflow: PickerMessage;
  /** Validity message for a value after `max` (`{max}`). */
  readonly rangeOverflow: PickerMessage;
  readonly unavailable: PickerMessage;
  readonly now: PickerMessage;
  readonly apply: PickerMessage;
  readonly cancel: PickerMessage;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly timePicker?: Partial<TimePickerLocaleText> | undefined;
  }
}

export const TIME_PICKER_DEFAULT_LOCALE_TEXT: TimePickerLocaleText = Object.freeze({
  openTimeList: 'Choose time',
  clear: 'Clear',
  timeList: 'Times',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  unavailable: 'This time is not available.',
  now: 'Now',
  apply: 'Apply',
  cancel: 'Cancel',
});

/** Second argument of `onValueChange`. */
export interface TimePickerValueChangeDetails {
  readonly source: ChangeSource;
  readonly reason: 'input' | 'option' | 'clear' | 'reset' | 'strict' | 'now' | 'apply';
  /** The form value: `HH:mm` or `HH:mm:ss` (`''` when empty). */
  readonly iso: string;
}

export interface TimePickerProps extends PickerFieldProps, TimeColumnsOptions {
  readonly value?: TimeInput | null | undefined;
  readonly defaultValue?: TimeInput | null | undefined;
  readonly onValueChange?: ((value: PlainTime | null, details: TimePickerValueChangeDetails) => void) | undefined;
  /** The panel: hour / minute columns (default) or a list of times (default with `step` or `renderOption`). */
  readonly timePanel?: 'columns' | 'list' | undefined;
  /** A choice only changes a draft that Apply commits. Default `true` for columns, `false` for the list. */
  readonly confirm?: boolean | undefined;
  /** A button that commits the current time and closes. Default `true`. */
  readonly showNowButton?: boolean | undefined;
  /** Minutes between list options (default 30). */
  readonly step?: number | undefined;
  readonly min?: TimeInput | null | undefined;
  readonly max?: TimeInput | null | undefined;
  /** Disabled times: skipped in the list, invalid when typed. */
  readonly isTimeDisabled?: ((time: PlainTime) => boolean) | undefined;
  /** Deepest segment (default `'minute'`). */
  readonly granularity?: 'hour' | 'minute' | 'second' | undefined;
  /** Display format of the field (`Intl` options, a skeleton or a pattern); `Intl` options also format the option labels. */
  readonly format?: DateFormat | undefined;
  /** Where the popup starts and what Up / Down seed the empty segments with, without a value. */
  readonly placeholderValue?: TimeInput | null | undefined;
  /** Option content. */
  readonly renderOption?: ((ctx: TimeOptionContext) => ReactNode) | undefined;
  readonly localeText?: Partial<TimePickerLocaleText> | undefined;
  readonly ref?: Ref<PickerHandle> | undefined;
}

export function isoTime(t: PlainTime | null, granularity: 'hour' | 'minute' | 'second'): string {
  if (!t) return '';
  const p = (n: number): string => String(n).padStart(2, '0');
  return granularity === 'second' ? `${p(t.hour)}:${p(t.minute)}:${p(t.second)}` : `${p(t.hour)}:${p(t.minute)}`;
}

/** A time input in `zone`, down to `granularity` when given; an instant waits for the zone (server render: `null`). */
function timeOf(input: unknown, zone: string | null, granularity?: 'hour' | 'minute' | 'second'): PlainTime | null {
  if (input === null || input === undefined || (isInstant(input) && !zone)) return null;
  const t = toPlainTime(input, zone ?? undefined);
  return t && granularity ? plainTime(t.hour, granularity === 'hour' ? 0 : t.minute, granularity === 'second' ? t.second : 0) : t;
}


export function TimePicker(ownProps: TimePickerProps) {
  const props = useFormControl(ownProps, NULL_CONTROL, true);
  const locale = useLocale(props.locale) ?? 'en-US';
  const granularity = props.granularity ?? 'minute';
  const zone = useTimeZone(props.timeZone);
  const text = { ...TIME_PICKER_DEFAULT_LOCALE_TEXT, ...useLocaleText('timePicker', props.localeText) };
  const rootRef = useRef<HTMLDivElement | null>(null);
  const controlRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const focusOpen = useRef<FocusOpenFlags>({ returning: false, opened: false });
  // Form resets remount the field: a partly typed entry has no value the reset could change.
  const [resets, setResets] = useState(0);
  const baseId = useId();
  const id = props.id ?? `${baseId}field`;
  const labelId = `${baseId}label`;
  const descriptionId = `${baseId}description`;
  const errorId = `${baseId}error`;
  const warningId = `${baseId}warning`;
  const listId = `${baseId}list`;

  // `defaultValue` is read once; an instant resolves when the zone does (after hydration without `timeZone`).
  const [defaultInput] = useState(() => props.defaultValue);
  const initial = timeOf(defaultInput, zone, granularity);
  const controlled = props.value !== undefined;
  // Uncontrolled and untouched (`undefined`): the resolved default.
  const [touched, setStored] = useControllableState<PlainTime | null | undefined, [TimePickerValueChangeDetails]>(controlled ? timeOf(props.value, zone, granularity) : undefined, undefined, (next, details) => props.onValueChange?.(next ?? null, details), 'value');
  const stored = touched === undefined ? initial : touched;
  const value = stored;
  const columns = (props.timePanel ?? (props.step !== undefined || props.renderOption ? 'list' : 'columns')) === 'columns';
  // The popup of the columns is the dialog the trigger controls; the list has its own id inside its popup.
  const popupId = columns ? listId : `${listId}popup`;
  const confirm = props.confirm ?? columns;
  // The choice not yet applied; `undefined` shows the value.
  const [draft, setDraft] = useState<PlainTime | null | undefined>(undefined);
  const shown = draft === undefined ? value : draft;
  const min = timeOf(props.min, zone);
  const max = timeOf(props.max, zone);
  const placeholderValue = timeOf(props.placeholderValue, zone);
  const step = granularity === 'hour' ? Math.max(60, props.step ?? 60) : (props.step ?? 30);
  const minKey = min ? min.toString() : '';
  const maxKey = max ? max.toString() : '';
  const options = useMemo(() => timeOptions(step, minKey ? timeOf(minKey, null) : null, maxKey ? timeOf(maxKey, null) : null), [step, minKey, maxKey]);
  const isDisabled = props.isTimeDisabled;
  const formatter = useMemo(() => {
    const options: Intl.DateTimeFormatOptions = typeof props.format === 'object' ? props.format : { hour: 'numeric', minute: '2-digit', ...(granularity === 'second' ? { second: '2-digit' } : null) };
    return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC', ...(props.hourCycle ? { hourCycle: props.hourCycle } : null) });
  }, [locale, props.format, props.hourCycle, granularity]);
  const format = (t: PlainTime): string => formatter.format(Date.UTC(1970, 0, 1, t.hour, t.minute, t.second));

  const below = value !== null && min !== null && compareTimes(value, min) < 0;
  const above = value !== null && max !== null && compareTimes(value, max) > 0;
  const unavailable = value !== null && Boolean(isDisabled?.(value));
  const validity = below ? formatText(text.rangeUnderflow, { min: format(min) }, locale) : above ? formatText(text.rangeOverflow, { max: format(max) }, locale) : unavailable ? formatText(text.unavailable, {}, locale) : '';
  const invalid = Boolean(props.invalid) || validity !== '';

  const { open, mode, setOpen } = usePickerOpen(props, rootRef);
  const [active, setActive] = useState(-1);
  const optionDisabled = (i: number): boolean => Boolean(isDisabled?.(options[i] as PlainTime));
  // Every way of opening (`open` and `defaultOpen` too) starts at the value.
  const [wasOpen, setWasOpen] = useState(false);
  if (open !== wasOpen) {
    setWasOpen(open);
    setDraft(undefined);
    const start = nearestOption(options, value ?? placeholderValue);
    if (open) setActive(start >= 0 && optionDisabled(start) ? stepOption(options.length, start, 1, optionDisabled) : start);
  }
  const lazy = useLazyModule(loadPopup, open);

  const iso = (t: PlainTime | null): string => isoTime(t, granularity);
  const field = usePickerField(props, iso(value), invalid, rootRef);
  const commit = (next: PlainTime | null, source: ChangeSource, reason: TimePickerValueChangeDetails['reason']): void => {
    setDraft(undefined);
    if (next === value || (next && value && compareTimes(next, value) === 0)) return;
    setStored(next, { source, reason, iso: iso(next) });
  };
  const show = (source: ChangeSource, reason: 'trigger' | 'keyboard' | 'focus' | 'field' | 'api'): void => {
    const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
    returnFocus.current = el && controlRef.current?.contains(el) && el.tagName !== 'BUTTON' ? el : null;
    setOpen(true, { source, reason });
  };
  const hide = (source: ChangeSource, reason: 'escape' | 'outside' | 'tab' | 'select' | 'apply' | 'cancel' | 'api' | 'trigger', refocus: boolean): void => {
    focusOpen.current.opened = false;
    setOpen(false, { source, reason });
    // Focus returns to the field when it was inside the picker (popup included) or lost; an Escape
    // pressed on another control (one that opened the list through `open` or `ref.open()`) leaves it there.
    const doc = rootRef.current?.ownerDocument;
    const active = doc?.activeElement;
    if (refocus && (!active || active === doc?.body || inPicker(rootRef.current, popupId, active))) {
      const target = returnFocus.current;
      if (target?.isConnected) target.focus();
      else focusFirst(fieldRef.current);
    }
  };

  const handle: PickerHandle = {
    get element() {
      return rootRef.current;
    },
    focus: (options) => focusFirst(fieldRef.current, options),
    blur: () => {
      const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
      if (el && inPicker(rootRef.current, popupId, el)) el.blur();
    },
    open: () => show('api', 'api'),
    close: () => hide('api', 'api', false),
  };
  useImperativeHandle(props.ref, () => handle);

  const off = (t: PlainTime): boolean => Boolean(isDisabled?.(t)) || (min !== null && compareTimes(t, min) < 0) || (max !== null && compareTimes(t, max) > 0);
  const choose = (t: PlainTime, source: ChangeSource): void => {
    if (confirm) setDraft(t);
    else commit(t, source, 'option');
  };
  const apply = (source: ChangeSource): void => {
    if (!shown || off(shown)) return;
    commit(shown, source, 'apply');
    hide(source, 'apply', true);
  };
  /** The current time down to the granularity; only called in the client-only popup and its events. */
  const nowTime = (): PlainTime | null => {
    const wall = wallOf(Date.now(), zone ?? undefined);
    return wall ? timeOf(wall, zone, granularity) : null;
  };
  const nowDisabled = (): boolean => {
    const t = nowTime();
    return !t || off(t);
  };
  const [preview, setPreview] = usePreview<PlainTime>(props, open, controlRef);
  const actions = {
    renderAction: props.renderAction,
    now: props.showNowButton !== false ? formatText(text.now, {}, locale) : undefined,
    cancel: confirm ? formatText(text.cancel, {}, locale) : undefined,
    apply: confirm ? formatText(text.apply, {}, locale) : undefined,
    applyDisabled: !shown || off(shown),
    onNow: (source: ChangeSource): void => {
      const t = nowTime();
      if (!t || off(t)) return;
      commit(t, source, 'now');
      hide(source, 'select', true);
    },
    onCancel: (source: ChangeSource): void => hide(source, 'cancel', true),
    onApply: apply,
  };

  // Capture phase: list keys win over the segment keys while the list is open.
  const onControlKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      if (!open) show('keyboard', 'keyboard');
      return;
    }
    if (!open) return;
    if (e.key === 'Escape' || (e.altKey && e.key === 'ArrowUp')) {
      e.preventDefault();
      hide('keyboard', 'escape', true);
      return;
    }
    // The columns take their own keys once focused; Tab moves into them.
    if (columns) return;
    if (e.key === 'Tab') {
      hide('keyboard', 'tab', false);
      return;
    }
    const next = timeListKey(e.key, options.length, active, optionDisabled);
    if (next === null) return;
    e.preventDefault();
    e.stopPropagation();
    if (next === 'select') {
      const t = options[active];
      if (confirm) {
        // Focus stays in the field, so a second Enter on the drafted time applies it.
        if (!t || optionDisabled(active)) return;
        if (shown && compareTimes(t, shown) === 0) apply('keyboard');
        else setDraft(t);
        return;
      }
      if (t && !optionDisabled(active)) commit(t, 'keyboard', 'option');
      hide('keyboard', 'select', true);
    } else if (next >= 0) setActive(next);
  };

  const onFieldValue = (next: PlainTime | null, details: FieldChangeDetails): void => {
    commit(next, details.source === 'api' ? 'api' : details.source, fieldReason(details));
    if (open && next) {
      const i = nearestOption(options, next);
      if (i >= 0) setActive(i);
    }
  };

  // onFocus / onBlur once for the whole group, popup included.
  const onRootFocus = (e: FocusEvent<HTMLDivElement>): void => {
    if (inPicker(e.currentTarget, popupId, e.relatedTarget)) return;
    props.onFocus?.(e);
    // Not on the trigger: its click follows the focus and would close the popup again.
    if (props.openOnFocus && !open && !focusOpen.current.returning && !(e.target as Element).classList.contains('salmon-picker__trigger')) {
      show('keyboard', 'focus');
      focusOpen.current.opened = true;
    }
  };
  const onRootBlur = (e: FocusEvent<HTMLDivElement>): void => {
    if (inPicker(e.currentTarget, popupId, e.relatedTarget)) return;
    props.onBlur?.(e);
    field.blur();
  };

  const editable = props.editable !== false;
  // `editable={false}`: a click on the field toggles the popup, unless the focus of the same press just opened it.
  const onFieldClick = (): void => {
    if (focusOpen.current.opened) focusOpen.current.opened = false;
    else if (open) hide('pointer', 'trigger', false);
    else show('pointer', 'field');
  };
  const empty = value === null;
  const shell = {
    ...panelProps(props),
    id: popupId,
    anchorRef: controlRef,
    insideRef: rootRef,
    focusOpen,
    className: 'salmon-picker__popup salmon-time-picker__popup',
    'aria-label': formatText(columns ? text.openTimeList : text.timeList, {}, locale),
    onDismiss: (reason: 'escape' | 'outside' | 'tab'): void => hide(reason === 'outside' ? 'pointer' : 'keyboard', reason, reason === 'escape'),
  };
  const describedBy = cx(props['aria-describedby'], props.description ? descriptionId : null, field.message != null ? errorId : null, field.warnings != null ? warningId : null) || undefined;
  return (
    <div
      ref={rootRef}
      className={cx('salmon-time-picker', 'salmon-picker', props.className)}
      data-salmon-field=""
      style={props.style}
      dir={props.dir}
      data-size={props.size ?? 'md'}
      data-full-width={props.fullWidth ? '' : undefined}
      data-open={open ? '' : undefined}
      data-disabled={props.disabled ? '' : undefined}
      data-readonly={props.readOnly ? '' : undefined}
      data-invalid={field.bad ? '' : undefined}
      data-empty={empty ? '' : undefined}
      data-preview={preview ? '' : undefined}
      {...appearance(props)}
      {...field.attrs}
      onPointerDownCapture={() => {
        focusOpen.current.opened = false;
      }}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
    >
      <PickerLabel id={labelId} tooltip={field.tooltip} onClick={() => focusFirst(fieldRef.current)}>
        {props.label}
      </PickerLabel>
      <div {...domRest(props, PICKER_CALLBACKS)} ref={controlRef} className="salmon-picker__control" data-salmon-control="" data-clearable={props.clearable !== false && !props.disabled && !props.readOnly ? '' : undefined} onKeyDownCapture={onControlKeyDown}>
        {adornment(props.startAdornment, 'start')}
        <TimeField
          key={resets}
          {...(defined({
            id: id,
            ref: fieldRef,
            className: 'salmon-picker__field',
            size: 'md',
            value: value,
            preview: preview ?? undefined,
            onValueChange: onFieldValue,
            granularity: granularity,
            locale: locale,
            format: props.format,
            hourCycle: props.hourCycle,
            min: min ?? undefined,
            max: max ?? undefined,
            isTimeDisabled: isDisabled,
            strict: props.strict,
            autoFocus: props.autoFocus && resets === 0,
            disabled: props.disabled,
            readOnly: props.readOnly || !editable,
            invalid: props.invalid || field.failed,
            required: field.required,
            placeholderValue: placeholderValue ?? undefined,
            'aria-label': props['aria-label'],
            'aria-labelledby': props['aria-labelledby'] ?? (props.label ? labelId : undefined),
            'aria-describedby': describedBy,
            onClick: !editable && !props.disabled && !props.readOnly ? onFieldClick : undefined,
          }) as unknown as TimeFieldProps)}
        />
        {props.placeholder && empty ? (
          <span className="salmon-picker__placeholder" aria-hidden="true">
            {props.placeholder}
          </span>
        ) : null}
        {adornment(props.endAdornment, 'end')}
        {props.clearable !== false && !empty && !props.disabled && !props.readOnly ? (
          <button
            type="button"
            className="salmon-picker__clear"
            aria-label={formatText(text.clear, {}, locale)}
            tabIndex={-1}
            onClick={(e) => {
              commit(null, sourceOf(e), 'clear');
              props.onClear?.();
              focusFirst(fieldRef.current);
            }}
          />
        ) : null}
        <button
          type="button"
          className="salmon-picker__trigger"
          data-icon="time"
          aria-label={formatText(text.openTimeList, {}, locale)}
          aria-haspopup={columns ? 'dialog' : 'listbox'}
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          disabled={props.disabled}
          aria-disabled={props.readOnly || undefined}
          tabIndex={-1}
          onClick={(e) => {
            if (props.readOnly) return;
            if (open) hide(sourceOf(e), 'trigger', true);
            else {
              show(sourceOf(e), 'trigger');
              // The columns take focus themselves.
              if (!columns) focusFirst(fieldRef.current, { preventScroll: true });
            }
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
      {props.name !== undefined || props.required ? (
        <FormValue
          name={props.name}
          form={props.form}
          value={iso(value)}
          required={props.required}
          disabled={props.disabled}
          validity={validity}
          onInvalid={(first) => {
            props.onInvalid?.();
            if (first) focusFirst(fieldRef.current);
          }}
          onReset={() => {
            setResets((n) => n + 1);
            if (controlled) return;
            commit(initial, 'api', 'reset');
          }}
        />
      ) : null}
      {open && mode && lazy ? (
        columns ? (
          <lazy.TimePickerColumnsPopup
            shell={{ ...shell, mode, role: 'dialog' }}
            id={`${listId}columns`}
            locale={locale}
            granularity={granularity}
            format={props.format}
            hourCycle={props.hourCycle}
            hourStep={props.hourStep}
            minuteStep={props.minuteStep}
            secondStep={props.secondStep}
            hideDisabledOptions={props.hideDisabledOptions}
            changeOnScroll={props.changeOnScroll}
            value={shown}
            placeholderValue={placeholderValue}
            isDisabled={off}
            aria-label={formatText(text.timeList, {}, locale)}
            onChange={choose}
            onHover={setPreview}
            onEnter={() => (confirm ? apply('keyboard') : hide('keyboard', 'select', true))}
            actions={actions}
            nowDisabled={nowDisabled}
          />
        ) : (
          <lazy.TimePickerPopup
            shell={{ ...shell, mode }}
            controlRef={controlRef}
            id={listId}
            options={options}
            selected={shown}
            active={active}
            format={format}
            isDisabled={isDisabled}
            renderOption={props.renderOption}
            aria-label={formatText(text.timeList, {}, locale)}
            onActiveChange={setActive}
            onHover={setPreview}
            onSelect={(t, e) => {
              choose(t, sourceOf(e));
              if (!confirm) hide(sourceOf(e), 'select', true);
            }}
            actions={actions}
            nowDisabled={nowDisabled}
          />
        )
      ) : null}
    </div>
  );
}
