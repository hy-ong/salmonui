// English text of the @salmonui/calendars families: the built-in text of the
// components, kept equal to it by `npm run locales:english`.

export const calendar = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  previousDecade: 'Previous decade',
  nextDecade: 'Next decade',
  today: 'Today',
  quarterLabel: 'Q{quarter}',
  weekNumber: 'Wk',
  weekNumberHeader: 'Week',
  weekNumberLabel: 'Week {week}',
  rangeStartSelected: '{date} selected as the start date',
  rangeEndSelected: '{date} selected as the end date',
  selectedRange: { one: '{start} to {end}, {count} day', other: '{start} to {end}, {count} days' },
});

export const dateField = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'yyyy',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'year',
  quarterLabel: 'quarter',
  monthLabel: 'month',
  weekLabel: 'week',
  dayLabel: 'day',
  hourLabel: 'hour',
  minuteLabel: 'minute',
  secondLabel: 'second',
  dayPeriodLabel: 'AM/PM',
  empty: 'Empty',
});

export const datePicker = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Choose date',
  chooseDateTime: 'Choose date and time',
  clear: 'Clear',
  close: 'Close',
  time: 'Time',
  timeList: 'Times',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  unavailable: 'This date is not available.',
  now: 'Now',
  apply: 'Apply',
  cancel: 'Cancel',
  presets: 'Presets',
  removeDate: 'Remove {date}',
});

export const dateRangePicker = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Choose date range',
  startDate: 'Start date',
  endDate: 'End date',
  startTime: 'Start time',
  endTime: 'End time',
  presets: 'Presets',
  apply: 'Apply',
  cancel: 'Cancel',
  clear: 'Clear',
  selectedDays: { one: '{count} day', other: '{count} days' },
  noRange: 'No range selected',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  tooShort: { other: 'Choose at least {min} days.' },
  tooLong: { other: 'Choose at most {max} days.' },
  reversed: 'The end date is before the start date.',
  unavailable: 'The range includes an unavailable date.',
});

export const timePicker = /* @__PURE__ */ Object.freeze({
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

export const timeRangePicker = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Choose time',
  startTime: 'Start time',
  endTime: 'End time',
  apply: 'Apply',
  cancel: 'Cancel',
  clear: 'Clear',
  now: 'Now',
  presets: 'Presets',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  unavailable: 'This time is not available.',
});
