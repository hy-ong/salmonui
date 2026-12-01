// Esperanto text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Antaŭa monato',
  nextMonth: 'Sekva monato',
  previousYear: 'Antaŭa jaro',
  nextYear: 'Sekva jaro',
  previousDecade: 'Antaŭa jardeko',
  nextDecade: 'Sekva jardeko',
  today: 'Hodiaŭ',
  weekNumber: 'Sem.',
  weekNumberHeader: 'Semajno',
  weekNumberLabel: 'Semajno {week}',
  rangeStartSelected: 'Elektita komenca dato: {date}',
  selectedRange: { one: 'De {start} ĝis {end}, {count} tago', other: 'De {start} ĝis {end}, {count} tagoj' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'jjjj',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'tt',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'atm',
  yearLabel: 'jaro',
  monthLabel: 'monato',
  dayLabel: 'tago',
  hourLabel: 'horo',
  minuteLabel: 'minuto',
  secondLabel: 'sekundo',
  dayPeriodLabel: 'atm/ptm',
  empty: 'Malplena',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Elekti daton',
  chooseDateTime: 'Elekti daton kaj horon',
  clear: 'Vakigi',
  close: 'Fermi',
  time: 'Horo',
  timeList: 'Horoj',
  rangeUnderflow: 'Plej frua permesata elekto: {min}.',
  rangeOverflow: 'Plej malfrua permesata elekto: {max}.',
  unavailable: 'Ĉi tiu dato ne estas disponebla.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Elekti datintervalon',
  startDate: 'Komenca dato',
  endDate: 'Fina dato',
  presets: 'Pretaj elektoj',
  apply: 'Apliki',
  cancel: 'Nuligi',
  clear: 'Vakigi',
  selectedDays: { one: '{count} tago', other: '{count} tagoj' },
  noRange: 'Neniu intervalo elektita',
  rangeUnderflow: 'Plej frua permesata elekto: {min}.',
  rangeOverflow: 'Plej malfrua permesata elekto: {max}.',
  tooShort: { one: 'Elektu almenaŭ {min} tagon.', other: 'Elektu almenaŭ {min} tagojn.' },
  tooLong: { one: 'Elektu maksimume {max} tagon.', other: 'Elektu maksimume {max} tagojn.' },
  reversed: 'La fina dato estas antaŭ la komenca dato.',
  unavailable: 'La intervalo enhavas nedisponeblan daton.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Elekti horon',
  clear: 'Vakigi',
  timeList: 'Horoj',
  rangeUnderflow: 'Plej frua permesata elekto: {min}.',
  rangeOverflow: 'Plej malfrua permesata elekto: {max}.',
  unavailable: 'Ĉi tiu horo ne estas disponebla.',
});
