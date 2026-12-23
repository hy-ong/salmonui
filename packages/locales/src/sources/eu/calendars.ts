// Basque text of the @salmonui/calendars families. Dates and times stand
// after a colon or between dashes, so that they need no case ending.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Aurreko hilabetea',
  nextMonth: 'Hurrengo hilabetea',
  previousYear: 'Aurreko urtea',
  nextYear: 'Hurrengo urtea',
  previousDecade: 'Aurreko hamarkada',
  nextDecade: 'Hurrengo hamarkada',
  today: 'Gaur',
  quarterLabel: '{quarter}. hiruhilekoa',
  weekNumber: 'Ast.',
  weekNumberHeader: 'Astea',
  weekNumberLabel: '{week}. astea',
  rangeStartSelected: 'Hautatutako hasiera-data: {date}',
  rangeEndSelected: 'Hautatutako amaiera-data: {date}',
  selectedRange: { one: '{start} – {end}, egun bat', other: '{start} – {end}, {count} egun' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'uuuu',
  quarterPlaceholder: '–',
  monthPlaceholder: 'hh',
  weekPlaceholder: '––',
  dayPlaceholder: 'ee',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'urtea',
  quarterLabel: 'hiruhilekoa',
  monthLabel: 'hilabetea',
  weekLabel: 'astea',
  dayLabel: 'eguna',
  hourLabel: 'ordua',
  minuteLabel: 'minutua',
  secondLabel: 'segundoa',
  dayPeriodLabel: 'AM/PM',
  empty: 'Hutsik',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Aukeratu data',
  chooseDateTime: 'Aukeratu data eta ordua',
  clear: 'Garbitu',
  close: 'Itxi',
  time: 'Ordua',
  timeList: 'Orduak',
  rangeUnderflow: 'Aukera daitekeen lehen data: {min}.',
  rangeOverflow: 'Aukera daitekeen azken data: {max}.',
  unavailable: 'Data hau ez dago erabilgarri.',
  now: 'Orain',
  apply: 'Aplikatu',
  cancel: 'Utzi',
  presets: 'Aurrez zehaztutako aukerak',
  removeDate: 'Kendu: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Aukeratu data-tartea',
  startDate: 'Hasiera-data',
  endDate: 'Amaiera-data',
  startTime: 'Hasiera-ordua',
  endTime: 'Amaiera-ordua',
  presets: 'Aurrez zehaztutako tarteak',
  apply: 'Aplikatu',
  cancel: 'Utzi',
  clear: 'Garbitu',
  selectedDays: { one: 'Egun bat', other: '{count} egun' },
  noRange: 'Ez da tarterik hautatu',
  rangeUnderflow: 'Aukera daitekeen lehen data: {min}.',
  rangeOverflow: 'Aukera daitekeen azken data: {max}.',
  tooShort: { one: 'Aukeratu gutxienez egun bat.', other: 'Aukeratu gutxienez {min} egun.' },
  tooLong: { one: 'Aukeratu gehienez egun bat.', other: 'Aukeratu gehienez {max} egun.' },
  reversed: 'Amaiera-data hasiera-data baino lehenagokoa da.',
  unavailable: 'Tarteak erabilgarri ez dagoen data bat hartzen du barne.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Aukeratu ordua',
  clear: 'Garbitu',
  timeList: 'Orduak',
  rangeUnderflow: 'Aukera daitekeen lehen ordua: {min}.',
  rangeOverflow: 'Aukera daitekeen azken ordua: {max}.',
  unavailable: 'Ordu hau ez dago erabilgarri.',
  now: 'Orain',
  apply: 'Aplikatu',
  cancel: 'Utzi',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Aukeratu ordua',
  startTime: 'Hasiera-ordua',
  endTime: 'Amaiera-ordua',
  apply: 'Aplikatu',
  cancel: 'Utzi',
  clear: 'Garbitu',
  now: 'Orain',
  presets: 'Aurrez zehaztutako tarteak',
  rangeUnderflow: 'Aukera daitekeen lehen ordua: {min}.',
  rangeOverflow: 'Aukera daitekeen azken ordua: {max}.',
  unavailable: 'Ordu hau ez dago erabilgarri.',
});
