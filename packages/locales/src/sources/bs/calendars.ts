// Bosnian text of the @salmonui/calendars families. Dates come in the
// nominative, so the sentences do not put a preposition before them.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Prethodni mjesec',
  nextMonth: 'Sljedeći mjesec',
  previousYear: 'Prethodna godina',
  nextYear: 'Sljedeća godina',
  previousDecade: 'Prethodna decenija',
  nextDecade: 'Sljedeća decenija',
  today: 'Danas',
  quarterLabel: 'KV{quarter}',
  weekNumber: 'Sed.',
  weekNumberHeader: 'Sedmica',
  weekNumberLabel: 'Sedmica {week}',
  rangeStartSelected: 'Odabrani početni datum: {date}',
  rangeEndSelected: 'Odabrani krajnji datum: {date}',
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
  dayPeriodPlaceholder: 'a. m.',
  yearLabel: 'godina',
  quarterLabel: 'kvartal',
  monthLabel: 'mjesec',
  weekLabel: 'sedmica',
  dayLabel: 'dan',
  hourLabel: 'sat',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'a. m./p. m.',
  empty: 'Prazno',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Odaberi datum',
  chooseDateTime: 'Odaberi datum i vrijeme',
  clear: 'Obriši',
  close: 'Zatvori',
  time: 'Vrijeme',
  timeList: 'Lista vremena',
  rangeUnderflow: 'Odaberite {min} ili kasniji datum.',
  rangeOverflow: 'Odaberite {max} ili raniji datum.',
  unavailable: 'Ovaj datum nije dostupan.',
  now: 'Sada',
  apply: 'Primijeni',
  cancel: 'Otkaži',
  presets: 'Unaprijed definisani rasponi',
  removeDate: 'Ukloni: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Odaberi raspon datuma',
  startDate: 'Početni datum',
  endDate: 'Krajnji datum',
  startTime: 'Početno vrijeme',
  endTime: 'Krajnje vrijeme',
  presets: 'Unaprijed definisani rasponi',
  apply: 'Primijeni',
  cancel: 'Otkaži',
  clear: 'Obriši',
  selectedDays: { one: '{count} dan', few: '{count} dana', other: '{count} dana' },
  noRange: 'Raspon nije odabran',
  rangeUnderflow: 'Odaberite {min} ili kasniji datum.',
  rangeOverflow: 'Odaberite {max} ili raniji datum.',
  tooShort: { one: 'Odaberite najmanje {min} dan.', few: 'Odaberite najmanje {min} dana.', other: 'Odaberite najmanje {min} dana.' },
  tooLong: { one: 'Odaberite najviše {max} dan.', few: 'Odaberite najviše {max} dana.', other: 'Odaberite najviše {max} dana.' },
  reversed: 'Krajnji datum je prije početnog datuma.',
  unavailable: 'Raspon sadrži datum koji nije dostupan.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Odaberi vrijeme',
  clear: 'Obriši',
  timeList: 'Lista vremena',
  rangeUnderflow: 'Odaberite {min} ili kasnije vrijeme.',
  rangeOverflow: 'Odaberite {max} ili ranije vrijeme.',
  unavailable: 'Ovo vrijeme nije dostupno.',
  now: 'Sada',
  apply: 'Primijeni',
  cancel: 'Otkaži',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Odaberi vrijeme',
  startTime: 'Početno vrijeme',
  endTime: 'Krajnje vrijeme',
  apply: 'Primijeni',
  cancel: 'Otkaži',
  clear: 'Obriši',
  now: 'Sada',
  presets: 'Unaprijed definisani rasponi',
  rangeUnderflow: 'Odaberite {min} ili kasnije vrijeme.',
  rangeOverflow: 'Odaberite {max} ili ranije vrijeme.',
  unavailable: 'Ovo vrijeme nije dostupno.',
});
