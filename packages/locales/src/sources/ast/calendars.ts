// Asturian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  previousYear: 'Añu anterior',
  nextYear: 'Añu siguiente',
  previousDecade: 'Década anterior',
  nextDecade: 'Década siguiente',
  today: 'Güei',
  weekNumber: 'Sel.',
  weekNumberHeader: 'Selmana',
  weekNumberLabel: 'Selmana {week}',
  rangeStartSelected: 'Data d’aniciu esbillada: {date}',
  selectedRange: { one: '{start} – {end}, {count} día', other: '{start} – {end}, {count} díes' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'añu',
  monthLabel: 'mes',
  dayLabel: 'día',
  hourLabel: 'hora',
  minuteLabel: 'minutu',
  secondLabel: 'segundu',
  dayPeriodLabel: 'AM/PM',
  empty: 'Baleru',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Escoyer data',
  chooseDateTime: 'Escoyer data y hora',
  clear: 'Llimpiar',
  close: 'Zarrar',
  time: 'Hora',
  timeList: 'Hores',
  rangeUnderflow: 'Escueyi {min} o dempués.',
  rangeOverflow: 'Escueyi {max} o enantes.',
  unavailable: 'Esta data nun ta disponible.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Escoyer intervalu de dates',
  startDate: 'Data d’aniciu',
  endDate: 'Data de fin',
  presets: 'Preestablecíos',
  apply: 'Aplicar',
  cancel: 'Encaboxar',
  clear: 'Llimpiar',
  selectedDays: { one: '{count} día', other: '{count} díes' },
  noRange: 'Nun hai nengún intervalu esbilláu',
  rangeUnderflow: 'Escueyi {min} o dempués.',
  rangeOverflow: 'Escueyi {max} o enantes.',
  tooShort: { one: 'Escueyi polo menos {min} día.', other: 'Escueyi polo menos {min} díes.' },
  tooLong: { one: 'Escueyi como muncho {max} día.', other: 'Escueyi como muncho {max} díes.' },
  reversed: 'La data de fin ye anterior a la data d’aniciu.',
  unavailable: 'L’intervalu inclúi una data que nun ta disponible.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Escoyer hora',
  clear: 'Llimpiar',
  timeList: 'Hores',
  rangeUnderflow: 'Escueyi {min} o dempués.',
  rangeOverflow: 'Escueyi {max} o enantes.',
  unavailable: 'Esta hora nun ta disponible.',
});
