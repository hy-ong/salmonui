// Ewe text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ɣleti si va yi',
  nextMonth: 'Ɣleti si gbɔna',
  previousYear: 'Ƒe si va yi',
  nextYear: 'Ƒe si gbɔna',
  previousDecade: 'Ƒe ewo siwo va yi',
  nextDecade: 'Ƒe ewo siwo gbɔna',
  today: 'Egbe',
  weekNumber: 'Kɔs',
  weekNumberHeader: 'Kɔsiɖa',
  weekNumberLabel: 'Kɔsiɖa {week}',
  rangeStartSelected: 'Gɔmedzeŋkeke: {date}',
  selectedRange: { one: 'Tso {start} va ɖo {end}, ŋkeke ɖeka', other: 'Tso {start} va ɖo {end}, ŋkeke {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ƒƒƒƒ',
  monthPlaceholder: 'ɣɣ',
  dayPlaceholder: 'ŋŋ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ŋdi',
  yearLabel: 'ƒe',
  monthLabel: 'ɣleti',
  dayLabel: 'ŋkeke',
  hourLabel: 'gaƒoƒo',
  minuteLabel: 'aɖabaƒoƒo',
  secondLabel: 'sekend',
  dayPeriodLabel: 'ŋdi/ɣetrɔ',
  empty: 'Naneke mele eme o',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tia ŋkeke',
  chooseDateTime: 'Tia ŋkeke kple gaƒoƒo',
  clear: 'Klɔ ɖa',
  close: 'Tu',
  time: 'Gaƒoƒo',
  timeList: 'Gaƒoƒowo',
  rangeUnderflow: 'Tia {min} alo ŋkeke si kplɔe ɖo.',
  rangeOverflow: 'Tia {max} alo ŋkeke si do ŋgɔ nɛ.',
  unavailable: 'Womate ŋu atia ŋkeke sia o.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tia ŋkekewo ƒe didime',
  startDate: 'Gɔmedzeŋkeke',
  endDate: 'Nuwuŋkeke',
  presets: 'Esiwo woɖo ɖi',
  apply: 'Zãe',
  cancel: 'Ɖe asi le eŋu',
  clear: 'Klɔ ɖa',
  selectedDays: { one: 'Ŋkeke ɖeka', other: 'Ŋkeke {count}' },
  noRange: 'Wometia ŋkekewo o',
  rangeUnderflow: 'Tia {min} alo ŋkeke si kplɔe ɖo.',
  rangeOverflow: 'Tia {max} alo ŋkeke si do ŋgɔ nɛ.',
  tooShort: { one: 'Tia ŋkeke ɖeka alo wu nenema.', other: 'Tia ŋkeke {min} alo wu nenema.' },
  tooLong: { one: 'Mègatia ŋkeke wu ɖeka o.', other: 'Mègatia ŋkeke wu {max} o.' },
  reversed: 'Nuwuŋkeke do ŋgɔ na gɔmedzeŋkeke.',
  unavailable: 'Ŋkeke aɖe si womate ŋu atia o le didime sia me.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tia gaƒoƒo',
  clear: 'Klɔ ɖa',
  timeList: 'Gaƒoƒowo',
  rangeUnderflow: 'Tia {min} alo gaƒoƒo si kplɔe ɖo.',
  rangeOverflow: 'Tia {max} alo gaƒoƒo si do ŋgɔ nɛ.',
  unavailable: 'Womate ŋu atia gaƒoƒo sia o.',
});
