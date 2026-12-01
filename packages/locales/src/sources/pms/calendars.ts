// Piedmontese text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mèis precedent',
  nextMonth: 'Mèis apress',
  previousYear: 'Ann precedent',
  nextYear: 'Ann apress',
  previousDecade: 'Decenni precedent',
  nextDecade: 'Decenni apress',
  today: 'Ancheuj',
  weekNumber: 'Sm.',
  weekNumberHeader: 'Sman-a',
  weekNumberLabel: 'Sman-a {week}',
  rangeStartSelected: '{date} selessionà com data d’inissi',
  selectedRange: { other: '{start} – {end}, {count} dì' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ann',
  monthLabel: 'mèis',
  dayLabel: 'dì',
  hourLabel: 'ora',
  minuteLabel: 'minuta',
  secondLabel: 'second',
  dayPeriodLabel: 'AM/PM',
  empty: 'Veuid',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Sërne na data',
  chooseDateTime: 'Sërne data e ora',
  clear: 'Polidé',
  close: 'Saré',
  time: 'Ora',
  timeList: 'Orari',
  rangeUnderflow: 'Sërne {min} o apress.',
  rangeOverflow: 'Sërne {max} o prima.',
  unavailable: 'Sta data a l’é nen disponìbil.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Sërne n’interval ëd date',
  startDate: 'Data d’inissi',
  endDate: 'Data ëd fin',
  presets: 'Interval predefinì',
  apply: 'Apliché',
  cancel: 'Anulé',
  clear: 'Polidé',
  selectedDays: { other: '{count} dì' },
  noRange: 'Gnun interval selessionà',
  rangeUnderflow: 'Sërne {min} o apress.',
  rangeOverflow: 'Sërne {max} o prima.',
  tooShort: { other: 'Sërne almanch {min} dì.' },
  tooLong: { other: 'Sërne al pì {max} dì.' },
  reversed: 'La data ëd fin a l’é prima dla data d’inissi.',
  unavailable: 'L’interval a conten na data nen disponìbil.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Sërne l’ora',
  clear: 'Polidé',
  timeList: 'Orari',
  rangeUnderflow: 'Sërne {min} o apress.',
  rangeOverflow: 'Sërne {max} o prima.',
  unavailable: 'St’ora a l’é nen disponìbil.',
});
