// Venetian text of the @salmonui/calendars families. "dì" (day) does not
// change in the plural, as in the CLDR units ("3 dì").
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Meze prima',
  nextMonth: 'Meze dopo',
  previousYear: 'Ano prima',
  nextYear: 'Ano dopo',
  previousDecade: 'Desenio prima',
  nextDecade: 'Desenio dopo',
  today: 'Uncó',
  weekNumber: 'Set.',
  weekNumberHeader: 'Setemana',
  weekNumberLabel: 'Setemana {week}',
  rangeStartSelected: 'Data de inisio selesionada: {date}',
  selectedRange: { one: 'Da {start} a {end}, {count} dì', many: 'Da {start} a {end}, {count} de dì', other: 'Da {start} a {end}, {count} dì' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ano',
  monthLabel: 'meze',
  dayLabel: 'dì',
  hourLabel: 'ora',
  minuteLabel: 'menuto',
  secondLabel: 'segondo',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vodo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Serni la data',
  chooseDateTime: 'Serni data e ora',
  clear: 'Neta',
  close: 'Sara',
  time: 'Ora',
  timeList: 'Orari',
  rangeUnderflow: 'Serni {min} o dopo.',
  rangeOverflow: 'Serni {max} o prima.',
  unavailable: 'Sta data no la xe disponìbile.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Serni el periodo',
  startDate: 'Data de inisio',
  endDate: 'Data de fine',
  presets: 'Periodi pronti',
  apply: 'Àplica',
  cancel: 'Anula',
  clear: 'Neta',
  selectedDays: { one: '{count} dì', many: '{count} de dì', other: '{count} dì' },
  noRange: 'Nisun periodo selesionà',
  rangeUnderflow: 'Serni {min} o dopo.',
  rangeOverflow: 'Serni {max} o prima.',
  tooShort: { one: 'Serni almanco {min} dì.', many: 'Serni almanco {min} de dì.', other: 'Serni almanco {min} dì.' },
  tooLong: { one: 'Serni al màsimo {max} dì.', many: 'Serni al màsimo {max} de dì.', other: 'Serni al màsimo {max} dì.' },
  reversed: 'La data de fine la xe prima de la data de inisio.',
  unavailable: 'El periodo el ga drento na data no disponìbile.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Serni l’ora',
  clear: 'Neta',
  timeList: 'Orari',
  rangeUnderflow: 'Serni {min} o dopo.',
  rangeOverflow: 'Serni {max} o prima.',
  unavailable: 'Sta ora no la xe disponìbile.',
});
