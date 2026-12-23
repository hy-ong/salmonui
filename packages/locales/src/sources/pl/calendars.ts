// pl text of the @salmonui/calendars families (see ../pl.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Poprzedni miesiąc',
  nextMonth: 'Następny miesiąc',
  previousYear: 'Poprzedni rok',
  nextYear: 'Następny rok',
  previousDecade: 'Poprzednia dekada',
  nextDecade: 'Następna dekada',
  today: 'Dzisiaj',
  quarterLabel: '{quarter} kw.',
  weekNumber: 'Tydz.',
  weekNumberHeader: 'Tydzień',
  weekNumberLabel: 'Tydzień {week}',
  rangeStartSelected: 'Wybrano datę rozpoczęcia: {date}',
  rangeEndSelected: 'Wybrano datę zakończenia: {date}',
  selectedRange: {
    one: 'Początek: {start}, koniec: {end}, {count} dzień',
    few: 'Początek: {start}, koniec: {end}, {count} dni',
    many: 'Początek: {start}, koniec: {end}, {count} dni',
    other: 'Początek: {start}, koniec: {end}, {count} dnia',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'rrrr',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'rok',
  quarterLabel: 'kwartał',
  monthLabel: 'miesiąc',
  weekLabel: 'tydzień',
  dayLabel: 'dzień',
  hourLabel: 'godzina',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Puste',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Wybierz datę',
  chooseDateTime: 'Wybierz datę i godzinę',
  clear: 'Wyczyść',
  close: 'Zamknij',
  time: 'Godzina',
  timeList: 'Lista godzin',
  rangeUnderflow: 'Najwcześniejsza dostępna data: {min}.',
  rangeOverflow: 'Najpóźniejsza dostępna data: {max}.',
  unavailable: 'Ta data jest niedostępna.',
  now: 'Teraz',
  apply: 'Zastosuj',
  cancel: 'Anuluj',
  presets: 'Gotowe zakresy',
  removeDate: 'Usuń: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Wybierz zakres dat',
  startDate: 'Data rozpoczęcia',
  endDate: 'Data zakończenia',
  startTime: 'Godzina rozpoczęcia',
  endTime: 'Godzina zakończenia',
  presets: 'Gotowe zakresy',
  apply: 'Zastosuj',
  cancel: 'Anuluj',
  clear: 'Wyczyść',
  selectedDays: { one: '{count} dzień', few: '{count} dni', many: '{count} dni', other: '{count} dnia' },
  noRange: 'Nie wybrano zakresu',
  rangeUnderflow: 'Najwcześniejsza dostępna data: {min}.',
  rangeOverflow: 'Najpóźniejsza dostępna data: {max}.',
  tooShort: 'Minimalna liczba dni: {min}.',
  tooLong: 'Maksymalna liczba dni: {max}.',
  reversed: 'Data zakończenia jest wcześniejsza niż data rozpoczęcia.',
  unavailable: 'Zakres zawiera niedostępną datę.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Wybierz godzinę',
  clear: 'Wyczyść',
  timeList: 'Lista godzin',
  rangeUnderflow: 'Najwcześniejsza dostępna godzina: {min}.',
  rangeOverflow: 'Najpóźniejsza dostępna godzina: {max}.',
  unavailable: 'Ta godzina jest niedostępna.',
  now: 'Teraz',
  apply: 'Zastosuj',
  cancel: 'Anuluj',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Wybierz godzinę',
  startTime: 'Godzina rozpoczęcia',
  endTime: 'Godzina zakończenia',
  apply: 'Zastosuj',
  cancel: 'Anuluj',
  clear: 'Wyczyść',
  now: 'Teraz',
  presets: 'Gotowe zakresy',
  rangeUnderflow: 'Najwcześniejsza dostępna godzina: {min}.',
  rangeOverflow: 'Najpóźniejsza dostępna godzina: {max}.',
  unavailable: 'Ta godzina jest niedostępna.',
});
