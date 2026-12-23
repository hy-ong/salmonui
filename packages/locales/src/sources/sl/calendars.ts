// Slovenian text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Prejšnji mesec',
  nextMonth: 'Naslednji mesec',
  previousYear: 'Prejšnje leto',
  nextYear: 'Naslednje leto',
  previousDecade: 'Prejšnje desetletje',
  nextDecade: 'Naslednje desetletje',
  today: 'Danes',
  quarterLabel: '{quarter}. četrtletje',
  weekNumber: 'Ted.',
  weekNumberHeader: 'Teden',
  weekNumberLabel: '{week}. teden',
  rangeStartSelected: 'Izbrani začetni datum: {date}',
  rangeEndSelected: 'Izbrani končni datum: {date}',
  // The dates come in the nominative, so a dash joins them.
  selectedRange: {
    one: '{start} – {end}, {count} dan',
    two: '{start} – {end}, {count} dneva',
    few: '{start} – {end}, {count} dni',
    other: '{start} – {end}, {count} dni',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'llll',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'dop.',
  yearLabel: 'leto',
  quarterLabel: 'četrtletje',
  monthLabel: 'mesec',
  weekLabel: 'teden',
  dayLabel: 'dan',
  hourLabel: 'ura',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'dop./pop.',
  empty: 'Ni izpolnjeno',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Izberi datum',
  chooseDateTime: 'Izberi datum in uro',
  clear: 'Počisti',
  close: 'Zapri',
  time: 'Ura',
  timeList: 'Seznam ur',
  rangeUnderflow: 'Najzgodnejša dovoljena vrednost: {min}.',
  rangeOverflow: 'Najpoznejša dovoljena vrednost: {max}.',
  unavailable: 'Ta datum ni na voljo.',
  now: 'Zdaj',
  apply: 'Uporabi',
  cancel: 'Prekliči',
  presets: 'Vnaprej določene možnosti',
  removeDate: 'Odstrani: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Izberi datumski obseg',
  startDate: 'Začetni datum',
  endDate: 'Končni datum',
  startTime: 'Začetni čas',
  endTime: 'Končni čas',
  presets: 'Vnaprej določeni obsegi',
  apply: 'Uporabi',
  cancel: 'Prekliči',
  clear: 'Počisti',
  selectedDays: { one: '{count} dan', two: '{count} dneva', few: '{count} dni', other: '{count} dni' },
  noRange: 'Noben obseg ni izbran',
  rangeUnderflow: 'Najzgodnejša dovoljena vrednost: {min}.',
  rangeOverflow: 'Najpoznejša dovoljena vrednost: {max}.',
  tooShort: { one: 'Izberite najmanj {min} dan.', two: 'Izberite najmanj {min} dneva.', few: 'Izberite najmanj {min} dni.', other: 'Izberite najmanj {min} dni.' },
  tooLong: { one: 'Izberite največ {max} dan.', two: 'Izberite največ {max} dneva.', few: 'Izberite največ {max} dni.', other: 'Izberite največ {max} dni.' },
  reversed: 'Končni datum je pred začetnim datumom.',
  unavailable: 'Obseg vključuje datum, ki ni na voljo.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Izberi uro',
  clear: 'Počisti',
  timeList: 'Seznam ur',
  rangeUnderflow: 'Najzgodnejša dovoljena vrednost: {min}.',
  rangeOverflow: 'Najpoznejša dovoljena vrednost: {max}.',
  unavailable: 'Ta ura ni na voljo.',
  now: 'Zdaj',
  apply: 'Uporabi',
  cancel: 'Prekliči',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Izberi uro',
  startTime: 'Začetni čas',
  endTime: 'Končni čas',
  apply: 'Uporabi',
  cancel: 'Prekliči',
  clear: 'Počisti',
  now: 'Zdaj',
  presets: 'Vnaprej določeni obsegi',
  rangeUnderflow: 'Najzgodnejša dovoljena vrednost: {min}.',
  rangeOverflow: 'Najpoznejša dovoljena vrednost: {max}.',
  unavailable: 'Ta ura ni na voljo.',
});
