// Uyghur (Arabic script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ئالدىنقى ئاي',
  nextMonth: 'كېيىنكى ئاي',
  previousYear: 'ئالدىنقى يىل',
  nextYear: 'كېيىنكى يىل',
  previousDecade: 'ئالدىنقى ئون يىل',
  nextDecade: 'كېيىنكى ئون يىل',
  today: 'بۈگۈن',
  weekNumber: 'ھەپتە',
  weekNumberHeader: 'ھەپتە',
  weekNumberLabel: '{week}-ھەپتە',
  rangeStartSelected: 'باشلىنىش چېسلاسى تاللاندى: {date}',
  selectedRange: '{start} – {end}، {count} كۈن',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'يىل',
  monthPlaceholder: 'ئاي',
  dayPlaceholder: 'كۈن',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'چ.ب',
  yearLabel: 'يىل',
  monthLabel: 'ئاي',
  dayLabel: 'كۈن',
  hourLabel: 'سائەت',
  minuteLabel: 'مىنۇت',
  secondLabel: 'سېكۇنت',
  dayPeriodLabel: 'چۈشتىن بۇرۇن/كېيىن',
  empty: 'بوش',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'چېسلا تاللاش',
  chooseDateTime: 'چېسلا ۋە ۋاقىت تاللاش',
  clear: 'تازىلاش',
  close: 'تاقاش',
  time: 'ۋاقىت',
  timeList: 'ۋاقىتلار',
  rangeUnderflow: '{min} ياكى ئۇنىڭدىن كېيىنكىسىنى تاللاڭ.',
  rangeOverflow: '{max} ياكى ئۇنىڭدىن بۇرۇنقىسىنى تاللاڭ.',
  unavailable: 'بۇ چېسلانى تاللىغىلى بولمايدۇ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'چېسلا دائىرىسىنى تاللاش',
  startDate: 'باشلىنىش چېسلاسى',
  endDate: 'ئاخىرلىشىش چېسلاسى',
  presets: 'تەييار دائىرىلەر',
  apply: 'قوللىنىش',
  cancel: 'بىكار قىلىش',
  clear: 'تازىلاش',
  selectedDays: '{count} كۈن',
  noRange: 'دائىرە تاللانمىدى',
  rangeUnderflow: '{min} ياكى ئۇنىڭدىن كېيىنكىسىنى تاللاڭ.',
  rangeOverflow: '{max} ياكى ئۇنىڭدىن بۇرۇنقىسىنى تاللاڭ.',
  tooShort: 'كەم دېگەندە {min} كۈن تاللاڭ.',
  tooLong: 'كۆپ بولغاندا {max} كۈن تاللاڭ.',
  reversed: 'ئاخىرلىشىش چېسلاسى باشلىنىش چېسلاسىدىن بۇرۇن.',
  unavailable: 'دائىرە ئىچىدە تاللىغىلى بولمايدىغان چېسلا بار.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ۋاقىت تاللاش',
  clear: 'تازىلاش',
  timeList: 'ۋاقىتلار',
  rangeUnderflow: '{min} ياكى ئۇنىڭدىن كېيىنكىسىنى تاللاڭ.',
  rangeOverflow: '{max} ياكى ئۇنىڭدىن بۇرۇنقىسىنى تاللاڭ.',
  unavailable: 'بۇ ۋاقىتنى تاللىغىلى بولمايدۇ.',
});
