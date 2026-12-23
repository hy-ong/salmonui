// Macedonian text of the @salmonui/calendars families.
// "седмица" is the week; "недела" also means Sunday.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Претходен месец',
  nextMonth: 'Следен месец',
  previousYear: 'Претходна година',
  nextYear: 'Следна година',
  previousDecade: 'Претходна деценија',
  nextDecade: 'Следна деценија',
  today: 'Денес',
  quarterLabel: 'Трим. {quarter}',
  weekNumber: 'Сед.',
  weekNumberHeader: 'Седмица',
  weekNumberLabel: 'Седмица {week}',
  rangeStartSelected: 'Избран почетен датум: {date}',
  rangeEndSelected: 'Избран краен датум: {date}',
  selectedRange: { one: 'Од {start} до {end}, {count} ден', other: 'Од {start} до {end}, {count} дена' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'гггг',
  quarterPlaceholder: '–',
  monthPlaceholder: 'мм',
  weekPlaceholder: '––',
  dayPlaceholder: 'дд',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'претпл.',
  yearLabel: 'година',
  quarterLabel: 'тримесечје',
  monthLabel: 'месец',
  weekLabel: 'седмица',
  dayLabel: 'ден',
  hourLabel: 'час',
  minuteLabel: 'минута',
  secondLabel: 'секунда',
  dayPeriodLabel: 'претпладне/попладне',
  empty: 'Празно',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Избери датум',
  chooseDateTime: 'Избери датум и време',
  clear: 'Исчисти',
  close: 'Затвори',
  time: 'Време',
  timeList: 'Времиња',
  rangeUnderflow: 'Најрана дозволена вредност: {min}.',
  rangeOverflow: 'Најдоцна дозволена вредност: {max}.',
  unavailable: 'Овој датум не е достапен.',
  now: 'Сега',
  apply: 'Примени',
  cancel: 'Откажи',
  presets: 'Подготвени периоди',
  removeDate: 'Отстрани: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Избери период',
  startDate: 'Почетен датум',
  endDate: 'Краен датум',
  startTime: 'Почетно време',
  endTime: 'Крајно време',
  presets: 'Подготвени периоди',
  apply: 'Примени',
  cancel: 'Откажи',
  clear: 'Исчисти',
  selectedDays: { one: '{count} ден', other: '{count} дена' },
  noRange: 'Не е избран период',
  rangeUnderflow: 'Најрана дозволена вредност: {min}.',
  rangeOverflow: 'Најдоцна дозволена вредност: {max}.',
  tooShort: { one: 'Изберете најмалку {min} ден.', other: 'Изберете најмалку {min} дена.' },
  tooLong: { one: 'Изберете најмногу {max} ден.', other: 'Изберете најмногу {max} дена.' },
  reversed: 'Крајниот датум е пред почетниот датум.',
  unavailable: 'Периодот содржи недостапен датум.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Избери време',
  clear: 'Исчисти',
  timeList: 'Времиња',
  rangeUnderflow: 'Најрана дозволена вредност: {min}.',
  rangeOverflow: 'Најдоцна дозволена вредност: {max}.',
  unavailable: 'Ова време не е достапно.',
  now: 'Сега',
  apply: 'Примени',
  cancel: 'Откажи',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Избери време',
  startTime: 'Почетно време',
  endTime: 'Крајно време',
  apply: 'Примени',
  cancel: 'Откажи',
  clear: 'Исчисти',
  now: 'Сега',
  presets: 'Подготвени периоди',
  rangeUnderflow: 'Најрана дозволена вредност: {min}.',
  rangeOverflow: 'Најдоцна дозволена вредност: {max}.',
  unavailable: 'Ова време не е достапно.',
});
