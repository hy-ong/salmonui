// Croatian text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Prethodni mjesec',
  nextMonth: 'Sljedeći mjesec',
  previousYear: 'Prethodna godina',
  nextYear: 'Sljedeća godina',
  previousDecade: 'Prethodno desetljeće',
  nextDecade: 'Sljedeće desetljeće',
  today: 'Danas',
  quarterLabel: '{quarter}. kv.',
  weekNumber: 'Tj.',
  weekNumberHeader: 'Tjedan',
  weekNumberLabel: '{week}. tjedan',
  rangeStartSelected: 'Početni datum: {date}',
  rangeEndSelected: 'Datum završetka: {date}',
  selectedRange: { one: '{start} – {end}, {count} dan', few: '{start} – {end}, {count} dana', other: '{start} – {end}, {count} dana' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'gggg',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'godina',
  quarterLabel: 'kvartal',
  monthLabel: 'mjesec',
  weekLabel: 'tjedan',
  dayLabel: 'dan',
  hourLabel: 'sat',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Prazno',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Odaberi datum',
  chooseDateTime: 'Odaberi datum i vrijeme',
  clear: 'Očisti',
  close: 'Zatvori',
  time: 'Vrijeme',
  timeList: 'Vremena',
  rangeUnderflow: 'Najranija dopuštena vrijednost: {min}.',
  rangeOverflow: 'Najkasnija dopuštena vrijednost: {max}.',
  unavailable: 'Taj datum nije dostupan.',
  now: 'Sada',
  apply: 'Primijeni',
  cancel: 'Odustani',
  presets: 'Unaprijed zadane mogućnosti',
  removeDate: 'Ukloni: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Odaberi raspon datuma',
  startDate: 'Datum početka',
  endDate: 'Datum završetka',
  startTime: 'Vrijeme početka',
  endTime: 'Vrijeme završetka',
  presets: 'Unaprijed zadani rasponi',
  apply: 'Primijeni',
  cancel: 'Odustani',
  clear: 'Očisti',
  selectedDays: { one: '{count} dan', few: '{count} dana', other: '{count} dana' },
  noRange: 'Raspon nije odabran',
  rangeUnderflow: 'Najranija dopuštena vrijednost: {min}.',
  rangeOverflow: 'Najkasnija dopuštena vrijednost: {max}.',
  tooShort: { one: 'Odaberite najmanje {min} dan.', few: 'Odaberite najmanje {min} dana.', other: 'Odaberite najmanje {min} dana.' },
  tooLong: { one: 'Odaberite najviše {max} dan.', few: 'Odaberite najviše {max} dana.', other: 'Odaberite najviše {max} dana.' },
  reversed: 'Datum završetka prethodi datumu početka.',
  unavailable: 'Raspon sadrži nedostupan datum.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Odaberi vrijeme',
  clear: 'Očisti',
  timeList: 'Vremena',
  rangeUnderflow: 'Najranija dopuštena vrijednost: {min}.',
  rangeOverflow: 'Najkasnija dopuštena vrijednost: {max}.',
  unavailable: 'To vrijeme nije dostupno.',
  now: 'Sada',
  apply: 'Primijeni',
  cancel: 'Odustani',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Odaberi vrijeme',
  startTime: 'Vrijeme početka',
  endTime: 'Vrijeme završetka',
  apply: 'Primijeni',
  cancel: 'Odustani',
  clear: 'Očisti',
  now: 'Sada',
  presets: 'Unaprijed zadani rasponi',
  rangeUnderflow: 'Najranija dopuštena vrijednost: {min}.',
  rangeOverflow: 'Najkasnija dopuštena vrijednost: {max}.',
  unavailable: 'To vrijeme nije dostupno.',
});
