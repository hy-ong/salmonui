// es text of the @salmonui/calendars families (see ../es.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  previousYear: 'Año anterior',
  nextYear: 'Año siguiente',
  previousDecade: 'Década anterior',
  nextDecade: 'Década siguiente',
  today: 'Hoy',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Sem.',
  weekNumberHeader: 'Semana',
  weekNumberLabel: 'Semana {week}',
  rangeStartSelected: 'Fecha de inicio seleccionada: {date}',
  rangeEndSelected: 'Fecha de fin seleccionada: {date}',
  selectedRange: {
    one: 'Del {start} al {end}, {count} día',
    many: 'Del {start} al {end}, {count} de días',
    other: 'Del {start} al {end}, {count} días',
  },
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
  dayPeriodPlaceholder: 'a. m.',
  yearLabel: 'año',
  quarterLabel: 'trimestre',
  monthLabel: 'mes',
  weekLabel: 'semana',
  dayLabel: 'día',
  hourLabel: 'hora',
  minuteLabel: 'minuto',
  secondLabel: 'segundo',
  dayPeriodLabel: 'a. m./p. m.',
  empty: 'Vacío',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Elegir fecha',
  chooseDateTime: 'Elegir fecha y hora',
  clear: 'Borrar',
  close: 'Cerrar',
  time: 'Hora',
  timeList: 'Horas',
  rangeUnderflow: 'Primera fecha permitida: {min}.',
  rangeOverflow: 'Última fecha permitida: {max}.',
  unavailable: 'Esta fecha no está disponible.',
  now: 'Ahora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  presets: 'Intervalos predefinidos',
  removeDate: 'Quitar {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Elegir intervalo de fechas',
  startDate: 'Fecha de inicio',
  endDate: 'Fecha de fin',
  startTime: 'Hora de inicio',
  endTime: 'Hora de fin',
  presets: 'Intervalos predefinidos',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Borrar',
  selectedDays: { one: '{count} día', many: '{count} de días', other: '{count} días' },
  noRange: 'Ningún intervalo seleccionado',
  rangeUnderflow: 'Primera fecha permitida: {min}.',
  rangeOverflow: 'Última fecha permitida: {max}.',
  tooShort: { one: 'Seleccione al menos {min} día.', many: 'Seleccione al menos {min} de días.', other: 'Seleccione al menos {min} días.' },
  tooLong: { one: 'Seleccione como máximo {max} día.', many: 'Seleccione como máximo {max} de días.', other: 'Seleccione como máximo {max} días.' },
  reversed: 'La fecha de fin es anterior a la fecha de inicio.',
  unavailable: 'El intervalo incluye una fecha no disponible.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Elegir hora',
  clear: 'Borrar',
  timeList: 'Horas',
  rangeUnderflow: 'Primera hora permitida: {min}.',
  rangeOverflow: 'Última hora permitida: {max}.',
  unavailable: 'Esta hora no está disponible.',
  now: 'Ahora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Elegir hora',
  startTime: 'Hora de inicio',
  endTime: 'Hora de fin',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Borrar',
  now: 'Ahora',
  presets: 'Intervalos predefinidos',
  rangeUnderflow: 'Primera hora permitida: {min}.',
  rangeOverflow: 'Última hora permitida: {max}.',
  unavailable: 'Esta hora no está disponible.',
});
