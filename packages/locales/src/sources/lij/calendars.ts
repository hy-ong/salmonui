// Ligurian (Genoese, official spelling of the Académia Ligùstica do Brénno)
// text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Meise precedente',
  nextMonth: 'Meise pròscimo',
  previousYear: 'Anno precedente',
  nextYear: 'Anno pròscimo',
  previousDecade: 'Deçennio precedente',
  nextDecade: 'Deçennio pròscimo',
  today: 'Ancheu',
  weekNumber: 'Set.',
  weekNumberHeader: 'Settemann-a',
  weekNumberLabel: 'Settemann-a {week}',
  rangeStartSelected: 'Dæta d’iniçio seleçionâ: {date}',
  selectedRange: { one: 'Da {start} a {end}, {count} giorno', other: 'Da {start} a {end}, {count} giorni' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'anno',
  monthLabel: 'meise',
  dayLabel: 'giorno',
  hourLabel: 'ôa',
  minuteLabel: 'menuto',
  secondLabel: 'segondo',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vêuo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Çerne a dæta',
  chooseDateTime: 'Çerne a dæta e l’ôa',
  clear: 'Netezzâ',
  close: 'Særâ',
  time: 'Ôa',
  timeList: 'Ôe',
  rangeUnderflow: 'Çerni {min} ò ciù tardi.',
  rangeOverflow: 'Çerni {max} ò ciù fito.',
  unavailable: 'Sta dæta a no l’é disponibile.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Çerne l’intervallo de dæte',
  startDate: 'Dæta d’iniçio',
  endDate: 'Dæta de fin',
  presets: 'Preimpostaçioin',
  apply: 'Aplicâ',
  cancel: 'Anulâ',
  clear: 'Netezzâ',
  selectedDays: { one: '{count} giorno', other: '{count} giorni' },
  noRange: 'Nisciun intervallo seleçionou',
  rangeUnderflow: 'Çerni {min} ò ciù tardi.',
  rangeOverflow: 'Çerni {max} ò ciù fito.',
  tooShort: { one: 'Çerni ao manco {min} giorno.', other: 'Çerni ao manco {min} giorni.' },
  tooLong: { one: 'Çerni ao ciù {max} giorno.', other: 'Çerni ao ciù {max} giorni.' },
  reversed: 'A dæta de fin a l’é primma da dæta d’iniçio.',
  unavailable: 'L’intervallo o gh’à unna dæta no disponibile.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Çerne l’ôa',
  clear: 'Netezzâ',
  timeList: 'Ôe',
  rangeUnderflow: 'Çerni {min} ò ciù tardi.',
  rangeOverflow: 'Çerni {max} ò ciù fito.',
  unavailable: 'St’ôa a no l’é disponibile.',
});
