// Catalan text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes següent',
  previousYear: 'Any anterior',
  nextYear: 'Any següent',
  previousDecade: 'Dècada anterior',
  nextDecade: 'Dècada següent',
  today: 'Avui',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Setm.',
  weekNumberHeader: 'Setmana',
  weekNumberLabel: 'Setmana {week}',
  rangeStartSelected: 'Data d’inici seleccionada: {date}',
  rangeEndSelected: 'Data de finalització seleccionada: {date}',
  selectedRange: { one: '{start} – {end}, {count} dia', many: '{start} – {end}, {count} de dies', other: '{start} – {end}, {count} dies' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a. m.',
  yearLabel: 'any',
  quarterLabel: 'trimestre',
  monthLabel: 'mes',
  weekLabel: 'setmana',
  dayLabel: 'dia',
  hourLabel: 'hora',
  minuteLabel: 'minut',
  secondLabel: 'segon',
  dayPeriodLabel: 'a. m./p. m.',
  empty: 'Buit',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Trieu una data',
  chooseDateTime: 'Trieu la data i l’hora',
  clear: 'Esborra',
  close: 'Tanca',
  time: 'Hora',
  timeList: 'Hores',
  rangeUnderflow: 'Valor mínim permès: {min}.',
  rangeOverflow: 'Valor màxim permès: {max}.',
  unavailable: 'Aquesta data no està disponible.',
  now: 'Ara',
  apply: 'Aplica',
  cancel: 'Cancel·la',
  presets: 'Intervals predefinits',
  removeDate: 'Elimina {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Trieu un interval de dates',
  startDate: 'Data d’inici',
  endDate: 'Data de finalització',
  startTime: 'Hora d’inici',
  endTime: 'Hora de finalització',
  presets: 'Intervals predefinits',
  apply: 'Aplica',
  cancel: 'Cancel·la',
  clear: 'Esborra',
  selectedDays: { one: '{count} dia', many: '{count} de dies', other: '{count} dies' },
  noRange: 'No s’ha seleccionat cap interval',
  rangeUnderflow: 'Data mínima permesa: {min}.',
  rangeOverflow: 'Data màxima permesa: {max}.',
  tooShort: { one: 'Trieu com a mínim {min} dia.', many: 'Trieu com a mínim {min} de dies.', other: 'Trieu com a mínim {min} dies.' },
  tooLong: { one: 'Trieu com a màxim {max} dia.', many: 'Trieu com a màxim {max} de dies.', other: 'Trieu com a màxim {max} dies.' },
  reversed: 'La data de finalització és anterior a la data d’inici.',
  unavailable: 'L’interval inclou una data no disponible.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Trieu una hora',
  clear: 'Esborra',
  timeList: 'Hores',
  rangeUnderflow: 'Hora mínima permesa: {min}.',
  rangeOverflow: 'Hora màxima permesa: {max}.',
  unavailable: 'Aquesta hora no està disponible.',
  now: 'Ara',
  apply: 'Aplica',
  cancel: 'Cancel·la',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Trieu una hora',
  startTime: 'Hora d’inici',
  endTime: 'Hora de finalització',
  apply: 'Aplica',
  cancel: 'Cancel·la',
  clear: 'Esborra',
  now: 'Ara',
  presets: 'Intervals predefinits',
  rangeUnderflow: 'Hora mínima permesa: {min}.',
  rangeOverflow: 'Hora màxima permesa: {max}.',
  unavailable: 'Aquesta hora no està disponible.',
});
