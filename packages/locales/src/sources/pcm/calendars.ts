// Nigerian Pidgin text of the @salmonui/calendars families. Nouns stay the
// same after a number, so most counts need no plural forms.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Di month before',
  nextMonth: 'Di next month',
  previousYear: 'Di year before',
  nextYear: 'Di next year',
  previousDecade: 'Di ten years before',
  nextDecade: 'Di next ten years',
  today: 'Today',
  quarterLabel: 'Q{quarter}',
  weekNumber: 'Wk',
  weekNumberHeader: 'Week',
  weekNumberLabel: 'Week {week}',
  rangeStartSelected: 'You don choose {date} as di date to start',
  rangeEndSelected: 'You don choose {date} as di date to end',
  selectedRange: '{start} reach {end}, {count} day',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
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
  dayPeriodLabel: 'AM or PM',
  empty: 'Notin dey inside',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Choose di date',
  chooseDateTime: 'Choose di date and di time',
  clear: 'Clear am',
  close: 'Close am',
  time: 'Time',
  timeList: 'Time wey you fit choose',
  rangeUnderflow: 'Choose {min} or any date wey dey afta am.',
  rangeOverflow: 'Choose {max} or any date wey dey before am.',
  unavailable: 'You no fit choose dis date.',
  now: 'Nau',
  apply: 'Use am',
  cancel: 'Cancel am',
  presets: 'Dates wey dey ready',
  removeDate: 'Comot {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Choose from which date reach which date',
  startDate: 'Date to start',
  endDate: 'Date to end',
  startTime: 'Taim to start',
  endTime: 'Taim to end',
  presets: 'Dates wey dey ready',
  apply: 'Use am',
  cancel: 'Cancel am',
  clear: 'Clear am',
  selectedDays: '{count} day',
  noRange: 'You neva choose any date',
  rangeUnderflow: 'Choose {min} or any date wey dey afta am.',
  rangeOverflow: 'Choose {max} or any date wey dey before am.',
  tooShort: 'Choose {min} day or pass dat.',
  tooLong: 'No choose pass {max} day.',
  reversed: 'Di date to end dey before di date to start.',
  unavailable: 'One date wey you no fit choose dey inside.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Choose di time',
  clear: 'Clear am',
  timeList: 'Time wey you fit choose',
  rangeUnderflow: 'Choose {min} or any time wey dey afta am.',
  rangeOverflow: 'Choose {max} or any time wey dey before am.',
  unavailable: 'You no fit choose dis time.',
  now: 'Nau',
  apply: 'Use am',
  cancel: 'Cancel am',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Choose di time',
  startTime: 'Taim to start',
  endTime: 'Taim to end',
  apply: 'Use am',
  cancel: 'Cancel am',
  clear: 'Clear am',
  now: 'Nau',
  presets: 'Dates wey dey ready',
  rangeUnderflow: 'Choose {min} or any time wey dey afta am.',
  rangeOverflow: 'Choose {max} or any time wey dey before am.',
  unavailable: 'You no fit choose dis time.',
});
