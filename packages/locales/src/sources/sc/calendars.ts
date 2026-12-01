// Sardinian text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mese pretzedente',
  nextMonth: 'Mese sighente',
  previousYear: 'Annu pretzedente',
  nextYear: 'Annu sighente',
  previousDecade: 'Dècada pretzedente',
  nextDecade: 'Dècada sighente',
  today: 'Oe',
  weekNumber: 'Ch.',
  weekNumberHeader: 'Chida',
  weekNumberLabel: 'Chida {week}',
  rangeStartSelected: 'Data de incumintzu seberada: {date}',
  selectedRange: { one: 'Dae {start} a {end}, {count} die', other: 'Dae {start} a {end}, {count} dies' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'annu',
  monthLabel: 'mese',
  dayLabel: 'die',
  hourLabel: 'ora',
  minuteLabel: 'minutu',
  secondLabel: 'segundu',
  dayPeriodLabel: 'AM/PM',
  empty: 'Bòidu',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Sèbera una data',
  chooseDateTime: 'Sèbera data e ora',
  clear: 'Lìmpia',
  close: 'Serra',
  time: 'Ora',
  timeList: 'Oràrios',
  rangeUnderflow: 'Sèbera {min} o una data posteriore.',
  rangeOverflow: 'Sèbera {max} o una data anteriore.',
  unavailable: 'Custa data no est disponìbile.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Sèbera un\'intervallu de datas',
  startDate: 'Data de incumintzu',
  endDate: 'Data de fine',
  presets: 'Intervallos predefinidos',
  apply: 'Àplica',
  cancel: 'Annulla',
  clear: 'Lìmpia',
  selectedDays: { one: '{count} die', other: '{count} dies' },
  noRange: 'Nissunu intervallu seberadu',
  rangeUnderflow: 'Sèbera {min} o una data posteriore.',
  rangeOverflow: 'Sèbera {max} o una data anteriore.',
  tooShort: { one: 'Sèbera a su mancu {min} die.', other: 'Sèbera a su mancu {min} dies.' },
  tooLong: { one: 'Sèbera comente a màssimu {max} die.', other: 'Sèbera comente a màssimu {max} dies.' },
  reversed: 'Sa data de fine est in antis de sa data de incumintzu.',
  unavailable: 'S\'intervallu cuntenet una data non disponìbile.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Sèbera s\'ora',
  clear: 'Lìmpia',
  timeList: 'Oràrios',
  rangeUnderflow: 'Sèbera {min} o un\'ora posteriore.',
  rangeOverflow: 'Sèbera {max} o un\'ora anteriore.',
  unavailable: 'Cust\'ora no est disponìbile.',
});
