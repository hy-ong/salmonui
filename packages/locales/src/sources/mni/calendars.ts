// Manipuri (Meitei, Bengali script) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'মমাংগী থা',
  nextMonth: 'মথংগী থা',
  previousYear: 'মমাংগী চহী',
  nextYear: 'মথংগী চহী',
  previousDecade: 'মমাংগী চহী তরা',
  nextDecade: 'মথংগী চহী তরা',
  today: 'ঙসি',
  weekNumber: 'হপ্তা',
  weekNumberHeader: 'হপ্তা',
  weekNumberLabel: 'হপ্তা {week}',
  rangeStartSelected: 'হৌরকফম তারিখ খনখ্রে: {date}',
  selectedRange: '{start} – {end}, নুমিৎ {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'চহী',
  monthPlaceholder: 'থা',
  dayPlaceholder: 'নুমিৎ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'নুমাং',
  yearLabel: 'চহী',
  monthLabel: 'থা',
  dayLabel: 'নুমিৎ',
  hourLabel: 'পুং',
  minuteLabel: 'মিনিট',
  secondLabel: 'সেকেন্ড',
  dayPeriodLabel: 'নুমাং/নুমিদাং',
  empty: 'অহাংবা',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'তারিখ খনবা',
  chooseDateTime: 'তারিখ অমসুং মতম খনবা',
  clear: 'শেংদোকপা',
  close: 'থিংজিনবা',
  time: 'মতম',
  timeList: 'মতমগী লিস্ট',
  rangeUnderflow: '{min} নত্রগা মতুংগী তারিখ অমা খনবিয়ু।',
  rangeOverflow: '{max} নত্রগা মমাংগী তারিখ অমা খনবিয়ু।',
  unavailable: 'তারিখ অসি ফংবা য়াদে।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'তারিখ রেঞ্জ খনবা',
  startDate: 'হৌরকফম তারিখ',
  endDate: 'লোইশিনফম তারিখ',
  presets: 'শেমদুনা থমলবা',
  apply: 'শীজিন্নবা',
  cancel: 'কেন্সেল তৌবা',
  clear: 'শেংদোকপা',
  selectedDays: 'নুমিৎ {count}',
  noRange: 'রেঞ্জ খনদ্রি',
  rangeUnderflow: '{min} নত্রগা মতুংগী তারিখ অমা খনবিয়ু।',
  rangeOverflow: '{max} নত্রগা মমাংগী তারিখ অমা খনবিয়ু।',
  tooShort: 'খ্বাইদগী হন্থবদা নুমিৎ {min} খনবিয়ু।',
  tooLong: 'খ্বাইদগী হেনবদা নুমিৎ {max} খনবিয়ু।',
  reversed: 'লোইশিনফম তারিখ অসি হৌরকফম তারিখকী মমাংদা লৈ।',
  unavailable: 'রেঞ্জ অসিদা ফংবা য়াদবা তারিখ অমা য়াওই।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'মতম খনবা',
  clear: 'শেংদোকপা',
  timeList: 'মতমগী লিস্ট',
  rangeUnderflow: '{min} নত্রগা মতুংগী মতম অমা খনবিয়ু।',
  rangeOverflow: '{max} নত্রগা মমাংগী মতম অমা খনবিয়ু।',
  unavailable: 'মতম অসি ফংবা য়াদে।',
});
