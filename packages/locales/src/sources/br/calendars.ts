// Breton text of the @salmonui/calendars families (peurunvan spelling). After
// a number a noun stays singular; "deiz" softens to "zeiz" after 2 (the `two`
// category), and the `many` category (millions) takes "a" and the plural, as in
// the CLDR unit patterns.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ar miz a-raok',
  nextMonth: 'Ar miz war-lerc’h',
  previousYear: 'Ar bloaz a-raok',
  nextYear: 'Ar bloaz war-lerc’h',
  previousDecade: 'An dekvloaziad a-raok',
  nextDecade: 'An dekvloaziad war-lerc’h',
  today: 'Hiziv',
  weekNumber: 'Siz.',
  weekNumberHeader: 'Sizhun',
  weekNumberLabel: 'Sizhun {week}',
  rangeStartSelected: 'Deiziad kregiñ diuzet: {date}',
  selectedRange: {
    one: '{start} – {end}, {count} deiz',
    two: '{start} – {end}, {count} zeiz',
    few: '{start} – {end}, {count} deiz',
    many: '{start} – {end}, {count} a zeizioù',
    other: '{start} – {end}, {count} deiz',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'bbbb',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR writes the Breton day periods as AM and GM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'bloaz',
  monthLabel: 'miz',
  dayLabel: 'deiz',
  hourLabel: 'eur',
  minuteLabel: 'munut',
  secondLabel: 'eilenn',
  dayPeriodLabel: 'AM/GM',
  empty: 'Goullo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Dibab un deiziad',
  chooseDateTime: 'Dibab un deiziad hag un eur',
  clear: 'Skarzhañ',
  close: 'Serriñ',
  time: 'Eur',
  timeList: 'Eurioù',
  rangeUnderflow: 'Dibabit {min} pe diwezhatoc’h.',
  rangeOverflow: 'Dibabit {max} pe abretoc’h.',
  unavailable: 'N’eo ket hegerz an deiziad-mañ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Dibab ur maread',
  startDate: 'Deiziad kregiñ',
  endDate: 'Deiziad echuiñ',
  presets: 'Mareadoù prest',
  apply: 'Arloañ',
  cancel: 'Nullañ',
  clear: 'Skarzhañ',
  selectedDays: { one: '{count} deiz', two: '{count} zeiz', few: '{count} deiz', many: '{count} a zeizioù', other: '{count} deiz' },
  noRange: 'Maread ebet diuzet',
  rangeUnderflow: 'Dibabit {min} pe diwezhatoc’h.',
  rangeOverflow: 'Dibabit {max} pe abretoc’h.',
  tooShort: {
    one: 'Dibabit {min} deiz da nebeutañ.',
    two: 'Dibabit {min} zeiz da nebeutañ.',
    few: 'Dibabit {min} deiz da nebeutañ.',
    many: 'Dibabit {min} a zeizioù da nebeutañ.',
    other: 'Dibabit {min} deiz da nebeutañ.',
  },
  tooLong: {
    one: 'Dibabit {max} deiz d’ar muiañ.',
    two: 'Dibabit {max} zeiz d’ar muiañ.',
    few: 'Dibabit {max} deiz d’ar muiañ.',
    many: 'Dibabit {max} a zeizioù d’ar muiañ.',
    other: 'Dibabit {max} deiz d’ar muiañ.',
  },
  reversed: 'Emañ an deiziad echuiñ a-raok an deiziad kregiñ.',
  unavailable: 'Er maread ez eus un deiziad n’eo ket hegerz.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Dibab un eur',
  clear: 'Skarzhañ',
  timeList: 'Eurioù',
  rangeUnderflow: 'Dibabit {min} pe diwezhatoc’h.',
  rangeOverflow: 'Dibabit {max} pe abretoc’h.',
  unavailable: 'N’eo ket hegerz an eur-mañ.',
});
