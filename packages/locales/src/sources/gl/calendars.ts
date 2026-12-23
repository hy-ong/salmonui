// Galician text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes seguinte',
  previousYear: 'Ano anterior',
  nextYear: 'Ano seguinte',
  previousDecade: 'Década anterior',
  nextDecade: 'Década seguinte',
  today: 'Hoxe',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Sem.',
  weekNumberHeader: 'Semana',
  weekNumberLabel: 'Semana {week}',
  rangeStartSelected: 'Data de inicio seleccionada: {date}',
  rangeEndSelected: 'Data de fin seleccionada: {date}',
  selectedRange: { one: '{start} – {end}, {count} día', many: '{start} – {end}, {count} de días', other: '{start} – {end}, {count} días' },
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
  dayPeriodPlaceholder: 'a.m.',
  yearLabel: 'ano',
  quarterLabel: 'trimestre',
  monthLabel: 'mes',
  weekLabel: 'semana',
  dayLabel: 'día',
  hourLabel: 'hora',
  minuteLabel: 'minuto',
  secondLabel: 'segundo',
  dayPeriodLabel: 'a.m./p.m.',
  empty: 'Baleiro',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Escoller data',
  chooseDateTime: 'Escoller data e hora',
  clear: 'Borrar',
  close: 'Pechar',
  time: 'Hora',
  timeList: 'Horas',
  rangeUnderflow: 'Escolla {min} ou unha data posterior.',
  rangeOverflow: 'Escolla {max} ou unha data anterior.',
  unavailable: 'Esta data non está dispoñible.',
  now: 'Agora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  presets: 'Intervalos predefinidos',
  removeDate: 'Quitar {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Escoller intervalo de datas',
  startDate: 'Data de inicio',
  endDate: 'Data de fin',
  startTime: 'Hora de inicio',
  endTime: 'Hora de fin',
  presets: 'Intervalos predefinidos',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Borrar',
  selectedDays: { one: '{count} día', many: '{count} de días', other: '{count} días' },
  noRange: 'Ningún intervalo seleccionado',
  rangeUnderflow: 'Escolla {min} ou unha data posterior.',
  rangeOverflow: 'Escolla {max} ou unha data anterior.',
  tooShort: { one: 'Escolla como mínimo {min} día.', many: 'Escolla como mínimo {min} de días.', other: 'Escolla como mínimo {min} días.' },
  tooLong: { one: 'Escolla como máximo {max} día.', many: 'Escolla como máximo {max} de días.', other: 'Escolla como máximo {max} días.' },
  reversed: 'A data de fin é anterior á data de inicio.',
  unavailable: 'O intervalo inclúe unha data non dispoñible.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Escoller hora',
  clear: 'Borrar',
  timeList: 'Horas',
  rangeUnderflow: 'Escolla {min} ou unha hora posterior.',
  rangeOverflow: 'Escolla {max} ou unha hora anterior.',
  unavailable: 'Esta hora non está dispoñible.',
  now: 'Agora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Escoller hora',
  startTime: 'Hora de inicio',
  endTime: 'Hora de fin',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Borrar',
  now: 'Agora',
  presets: 'Intervalos predefinidos',
  rangeUnderflow: 'Escolla {min} ou unha hora posterior.',
  rangeOverflow: 'Escolla {max} ou unha hora anterior.',
  unavailable: 'Esta hora non está dispoñible.',
});
