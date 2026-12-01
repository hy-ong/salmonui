// Lombard (Western Lombard, in the classical Milanese-based spelling of the
// CLDR lmo data) text of the @salmonui/calendars families. "dì", "mes" and
// "ann" do not change in the plural.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mes de prima',
  nextMonth: 'Mes dopo',
  previousYear: 'Ann de prima',
  nextYear: 'Ann dopo',
  previousDecade: 'Decenni de prima',
  nextDecade: 'Decenni dopo',
  today: 'Incoeu',
  weekNumber: 'Sett.',
  weekNumberHeader: 'Settimana',
  weekNumberLabel: 'Settimana {week}',
  rangeStartSelected: 'Data de inizi: {date}',
  selectedRange: { other: '{start} – {end}, {count} dì' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ann',
  monthLabel: 'mes',
  dayLabel: 'dì',
  hourLabel: 'ora',
  minuteLabel: 'minut',
  secondLabel: 'second',
  dayPeriodLabel: 'AM/PM',
  empty: 'Voeuj',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Sernì la data',
  chooseDateTime: 'Sernì data e ora',
  clear: 'Svoeujà',
  close: 'Serrà',
  time: 'Ora',
  timeList: 'Orari',
  rangeUnderflow: 'Sernì {min} o dopo.',
  rangeOverflow: 'Sernì {max} o prima.',
  unavailable: 'Questa data l’è minga disponibil.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Sernì l’interval de date',
  startDate: 'Data de inizi',
  endDate: 'Data de fin',
  presets: 'Interval predefinii',
  apply: 'Aplicà',
  cancel: 'Annullà',
  clear: 'Svoeujà',
  selectedDays: { other: '{count} dì' },
  noRange: 'Nissun interval selezionaa',
  rangeUnderflow: 'Sernì {min} o dopo.',
  rangeOverflow: 'Sernì {max} o prima.',
  tooShort: { other: 'Sernì almanch {min} dì.' },
  tooLong: { other: 'Sernì al massim {max} dì.' },
  reversed: 'La data de fin l’è prima de la data de inizi.',
  unavailable: 'L’interval el gh’ha dent ona data minga disponibil.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Sernì l’ora',
  clear: 'Svoeujà',
  timeList: 'Orari',
  rangeUnderflow: 'Sernì {min} o dopo.',
  rangeOverflow: 'Sernì {max} o prima.',
  unavailable: 'Quest’ora l’è minga disponibil.',
});
