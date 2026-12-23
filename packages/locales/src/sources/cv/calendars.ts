// Chuvash text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Умӗнхи уйӑх',
  nextMonth: 'Тепӗр уйӑх',
  previousYear: 'Умӗнхи ҫул',
  nextYear: 'Тепӗр ҫул',
  previousDecade: 'Умӗнхи вунӑ ҫул',
  nextDecade: 'Тепӗр вунӑ ҫул',
  today: 'Паян',
  quarterLabel: '{quarter}-мӗш чӗрӗк',
  weekNumber: 'Эр.',
  weekNumberHeader: 'Эрне',
  weekNumberLabel: 'Эрне {week}',
  rangeStartSelected: 'Пуҫламӑш дата суйланӑ: {date}',
  rangeEndSelected: 'Вӗҫ дата суйланӑ: {date}',
  selectedRange: '{start} – {end}, {count} кун',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ҫҫҫҫ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'уу',
  weekPlaceholder: '––',
  dayPlaceholder: 'кк',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'к. у.',
  yearLabel: 'ҫул',
  quarterLabel: 'чӗрӗк',
  monthLabel: 'уйӑх',
  weekLabel: 'эрне',
  dayLabel: 'кун',
  hourLabel: 'сехет',
  minuteLabel: 'минут',
  secondLabel: 'ҫеккунт',
  dayPeriodLabel: 'к. у./к. х.',
  empty: 'Пушӑ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Дата суйла',
  chooseDateTime: 'Датӑпа вӑхӑт суйла',
  clear: 'Тасат',
  close: 'Хуп',
  time: 'Вӑхӑт',
  timeList: 'Вӑхӑтсем',
  rangeUnderflow: 'Ҫак датӑна е кайрахрине суйлӑр: {min}.',
  rangeOverflow: 'Ҫак датӑна е маларахрине суйлӑр: {max}.',
  unavailable: 'Ку датӑна суйлама май ҫук.',
  now: 'Халӗ',
  apply: 'Усӑ кур',
  cancel: 'Пӑрахӑҫла',
  presets: 'Хатӗр тапхӑрсем',
  removeDate: 'Кӑлар: {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Дата тапхӑрне суйла',
  startDate: 'Пуҫламӑш дата',
  endDate: 'Вӗҫ дата',
  startTime: 'Пуҫламӑш вӑхӑт',
  endTime: 'Вӗҫ вӑхӑчӗ',
  presets: 'Хатӗр тапхӑрсем',
  apply: 'Усӑ кур',
  cancel: 'Пӑрахӑҫла',
  clear: 'Тасат',
  selectedDays: '{count} кун',
  noRange: 'Тапхӑр суйламан',
  rangeUnderflow: 'Ҫак датӑна е кайрахрине суйлӑр: {min}.',
  rangeOverflow: 'Ҫак датӑна е маларахрине суйлӑр: {max}.',
  tooShort: 'Сахалтан та {min} кун суйлӑр.',
  tooLong: 'Чи нумаййи {max} кун суйлама юрать.',
  reversed: 'Вӗҫ дата пуҫламӑш датӑран маларах тӑрать.',
  unavailable: 'Тапхӑрта суйлама май ҫук дата пур.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Вӑхӑт суйла',
  clear: 'Тасат',
  timeList: 'Вӑхӑтсем',
  rangeUnderflow: 'Ҫак вӑхӑта е кайрахрине суйлӑр: {min}.',
  rangeOverflow: 'Ҫак вӑхӑта е маларахрине суйлӑр: {max}.',
  unavailable: 'Ку вӑхӑта суйлама май ҫук.',
  now: 'Халӗ',
  apply: 'Усӑ кур',
  cancel: 'Пӑрахӑҫла',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Вӑхӑт суйла',
  startTime: 'Пуҫламӑш вӑхӑт',
  endTime: 'Вӗҫ вӑхӑчӗ',
  apply: 'Усӑ кур',
  cancel: 'Пӑрахӑҫла',
  clear: 'Тасат',
  now: 'Халӗ',
  presets: 'Хатӗр тапхӑрсем',
  rangeUnderflow: 'Ҫак вӑхӑта е кайрахрине суйлӑр: {min}.',
  rangeOverflow: 'Ҫак вӑхӑта е маларахрине суйлӑр: {max}.',
  unavailable: 'Ку вӑхӑта суйлама май ҫук.',
});
