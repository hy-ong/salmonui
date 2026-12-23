// Serbian (Latin, Ekavian) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Prethodni mesec',
  nextMonth: 'Sledeći mesec',
  previousYear: 'Prethodna godina',
  nextYear: 'Sledeća godina',
  previousDecade: 'Prethodna decenija',
  nextDecade: 'Sledeća decenija',
  today: 'Danas',
  quarterLabel: 'K{quarter}',
  weekNumber: 'Ned.',
  weekNumberHeader: 'Nedelja',
  // "nedelja" is both "week" and "Sunday"; the ordinal makes it the week.
  weekNumberLabel: '{week}. nedelja',
  rangeStartSelected: 'Izabran je početni datum: {date}',
  rangeEndSelected: 'Izabran je krajnji datum: {date}',
  selectedRange: {
    one: '{start} – {end}, {count} dan',
    few: '{start} – {end}, {count} dana',
    other: '{start} – {end}, {count} dana',
  },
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
  monthLabel: 'mesec',
  weekLabel: 'nedelja',
  dayLabel: 'dan',
  hourLabel: 'sat',
  minuteLabel: 'minut',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'pre podne / po podne',
  empty: 'Prazno',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Izaberi datum',
  chooseDateTime: 'Izaberi datum i vreme',
  clear: 'Obriši',
  close: 'Zatvori',
  time: 'Vreme',
  timeList: 'Spisak vremena',
  rangeUnderflow: 'Izaberite {min} ili kasnije.',
  rangeOverflow: 'Izaberite {max} ili ranije.',
  unavailable: 'Ovaj datum nije dostupan.',
  now: 'Sada',
  apply: 'Primeni',
  cancel: 'Otkaži',
  presets: 'Ponuđeni periodi',
  removeDate: 'Ukloni: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Izaberi period',
  startDate: 'Početni datum',
  endDate: 'Krajnji datum',
  startTime: 'Početno vreme',
  endTime: 'Krajnje vreme',
  presets: 'Ponuđeni periodi',
  apply: 'Primeni',
  cancel: 'Otkaži',
  clear: 'Obriši',
  selectedDays: { one: '{count} dan', few: '{count} dana', other: '{count} dana' },
  noRange: 'Period nije izabran',
  rangeUnderflow: 'Izaberite {min} ili kasnije.',
  rangeOverflow: 'Izaberite {max} ili ranije.',
  tooShort: {
    one: 'Izaberite najmanje {min} dan.',
    few: 'Izaberite najmanje {min} dana.',
    other: 'Izaberite najmanje {min} dana.',
  },
  tooLong: {
    one: 'Izaberite najviše {max} dan.',
    few: 'Izaberite najviše {max} dana.',
    other: 'Izaberite najviše {max} dana.',
  },
  reversed: 'Krajnji datum je pre početnog.',
  unavailable: 'Period sadrži datum koji nije dostupan.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Izaberi vreme',
  clear: 'Obriši',
  timeList: 'Spisak vremena',
  rangeUnderflow: 'Izaberite {min} ili kasnije.',
  rangeOverflow: 'Izaberite {max} ili ranije.',
  unavailable: 'Ovo vreme nije dostupno.',
  now: 'Sada',
  apply: 'Primeni',
  cancel: 'Otkaži',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Izaberi vreme',
  startTime: 'Početno vreme',
  endTime: 'Krajnje vreme',
  apply: 'Primeni',
  cancel: 'Otkaži',
  clear: 'Obriši',
  now: 'Sada',
  presets: 'Ponuđeni periodi',
  rangeUnderflow: 'Izaberite {min} ili kasnije.',
  rangeOverflow: 'Izaberite {max} ili ranije.',
  unavailable: 'Ovo vreme nije dostupno.',
});
