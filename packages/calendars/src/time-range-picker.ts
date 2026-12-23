'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';

// `@salmonui/calendars/time-range-picker`: `TimeRangePicker`, its types, and
// the date value types and helpers.
// CSS: `@salmonui/calendars/time-range-picker/styles.css`.

export { TimeRangePicker, TIME_RANGE_PICKER_DEFAULT_LOCALE_TEXT } from './time-range-picker/TimeRangePicker.js';
export type { TimeRangeAllowEmpty, TimeRangePickerLocaleText, TimeRangePickerProps, TimeRangePickerValue, TimeRangePickerValueChangeDetails, TimeRangePreset, TimeRangeValue } from './time-range-picker/TimeRangePicker.js';
export type { ChangeSource, PickerActionContext, PickerHandle, PickerOpenChangeDetails, PickerMessage, PickerPlacement, PickerVariant, PopupMode } from './internal/picker.js';
export { getRangeDays, toDate, toPlainDate, toPlainDateTime, toPlainTime } from '@salmonui/core/dates';
export type { DateInput, DateRange, DateTimeInput, PlainDate, PlainDateLike, PlainDateTime, PlainDateTimeLike, PlainTime, PlainTimeLike, TimeInput, WeekRule, WeekdayFormat } from '@salmonui/core/dates';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/calendars/time-range-picker', 'salmon-time-range-picker');
