// Estonian text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Eelmine kuu',
  nextMonth: 'Järgmine kuu',
  previousYear: 'Eelmine aasta',
  nextYear: 'Järgmine aasta',
  previousDecade: 'Eelmine kümnend',
  nextDecade: 'Järgmine kümnend',
  today: 'Täna',
  quarterLabel: '{quarter}. kv',
  weekNumber: 'Näd',
  weekNumberHeader: 'Nädal',
  weekNumberLabel: 'Nädal {week}',
  rangeStartSelected: 'Valitud alguskuupäev: {date}',
  rangeEndSelected: 'Valitud lõppkuupäev: {date}',
  selectedRange: { one: '{start} kuni {end}, {count} päev', other: '{start} kuni {end}, {count} päeva' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'kk',
  weekPlaceholder: '––',
  dayPlaceholder: 'pp',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'aasta',
  quarterLabel: 'kvartal',
  monthLabel: 'kuu',
  weekLabel: 'nädal',
  dayLabel: 'päev',
  hourLabel: 'tund',
  minuteLabel: 'minut',
  secondLabel: 'sekund',
  dayPeriodLabel: 'AM/PM',
  empty: 'Tühi',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Vali kuupäev',
  chooseDateTime: 'Vali kuupäev ja kellaaeg',
  clear: 'Tühjenda',
  close: 'Sule',
  time: 'Kellaaeg',
  timeList: 'Kellaajad',
  rangeUnderflow: 'Varaseim lubatud kuupäev: {min}.',
  rangeOverflow: 'Hiliseim lubatud kuupäev: {max}.',
  unavailable: 'See kuupäev pole saadaval.',
  now: 'Praegu',
  apply: 'Rakenda',
  cancel: 'Loobu',
  presets: 'Valmisvahemikud',
  removeDate: 'Eemalda: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vali kuupäevavahemik',
  startDate: 'Alguskuupäev',
  endDate: 'Lõppkuupäev',
  startTime: 'Algusaeg',
  endTime: 'Lõppaeg',
  presets: 'Valmisvahemikud',
  apply: 'Rakenda',
  cancel: 'Loobu',
  clear: 'Tühjenda',
  selectedDays: { one: '{count} päev', other: '{count} päeva' },
  noRange: 'Vahemikku pole valitud',
  rangeUnderflow: 'Varaseim lubatud kuupäev: {min}.',
  rangeOverflow: 'Hiliseim lubatud kuupäev: {max}.',
  tooShort: { one: 'Valige vähemalt {min} päev.', other: 'Valige vähemalt {min} päeva.' },
  tooLong: { one: 'Valige kõige rohkem {max} päev.', other: 'Valige kõige rohkem {max} päeva.' },
  reversed: 'Lõppkuupäev on enne alguskuupäeva.',
  unavailable: 'Vahemik sisaldab kuupäeva, mis pole saadaval.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vali kellaaeg',
  clear: 'Tühjenda',
  timeList: 'Kellaajad',
  rangeUnderflow: 'Varaseim lubatud kellaaeg: {min}.',
  rangeOverflow: 'Hiliseim lubatud kellaaeg: {max}.',
  unavailable: 'See kellaaeg pole saadaval.',
  now: 'Praegu',
  apply: 'Rakenda',
  cancel: 'Loobu',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vali kellaaeg',
  startTime: 'Algusaeg',
  endTime: 'Lõppaeg',
  apply: 'Rakenda',
  cancel: 'Loobu',
  clear: 'Tühjenda',
  now: 'Praegu',
  presets: 'Valmisvahemikud',
  rangeUnderflow: 'Varaseim lubatud kellaaeg: {min}.',
  rangeOverflow: 'Hiliseim lubatud kellaaeg: {max}.',
  unavailable: 'See kellaaeg pole saadaval.',
});
