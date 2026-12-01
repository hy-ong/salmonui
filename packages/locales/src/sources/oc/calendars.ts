// Occitan (Languedocien standard) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mes precedent',
  nextMonth: 'Mes seguent',
  previousYear: 'An precedent',
  nextYear: 'An seguent',
  previousDecade: 'Decennia precedenta',
  nextDecade: 'Decennia seguenta',
  today: 'Uèi',
  weekNumber: 'Setm.',
  weekNumberHeader: 'Setmana',
  weekNumberLabel: 'Setmana {week}',
  rangeStartSelected: '{date} seleccionat coma data de començament',
  selectedRange: { '=1': 'De {start} a {end}, {count} jorn', other: 'De {start} a {end}, {count} jorns' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'jj',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'an',
  monthLabel: 'mes',
  dayLabel: 'jorn',
  hourLabel: 'ora',
  minuteLabel: 'minuta',
  secondLabel: 'segonda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Void',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Causir una data',
  chooseDateTime: 'Causir una data e una ora',
  clear: 'Escafar',
  close: 'Tampar',
  time: 'Ora',
  timeList: 'Oras',
  rangeUnderflow: 'Causissètz {min} o una data posteriora.',
  rangeOverflow: 'Causissètz {max} o una data anteriora.',
  unavailable: 'Aquesta data es pas disponibla.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Causir un interval de datas',
  startDate: 'Data de començament',
  endDate: 'Data de fin',
  presets: 'Preseleccions',
  apply: 'Aplicar',
  cancel: 'Anullar',
  clear: 'Escafar',
  selectedDays: { '=1': '{count} jorn', other: '{count} jorns' },
  noRange: 'Cap d’interval seleccionat',
  rangeUnderflow: 'Causissètz {min} o una data posteriora.',
  rangeOverflow: 'Causissètz {max} o una data anteriora.',
  tooShort: { '=1': 'Causissètz almens {min} jorn.', other: 'Causissètz almens {min} jorns.' },
  tooLong: { '=1': 'Causissètz al maximum {max} jorn.', other: 'Causissètz al maximum {max} jorns.' },
  reversed: 'La data de fin es abans la data de començament.',
  unavailable: 'L’interval conten una data pas disponibla.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Causir una ora',
  clear: 'Escafar',
  timeList: 'Oras',
  rangeUnderflow: 'Causissètz {min} o una ora posteriora.',
  rangeOverflow: 'Causissètz {max} o una ora anteriora.',
  unavailable: 'Aquesta ora es pas disponibla.',
});
