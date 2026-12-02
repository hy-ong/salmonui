// Fula (Latin) text of the @salmonui/calendars families. The plural form
// "one" covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Lewru feƴƴundu',
  nextMonth: 'Lewru arayndu',
  previousYear: 'Hitaande feƴƴunde',
  nextYear: 'Hitaande arayde',
  previousDecade: 'Duuɓi sappo feƴƴuɗi',
  nextDecade: 'Duuɓi sappo arayɗi',
  today: 'Hannde',
  weekNumber: 'Yt',
  weekNumberHeader: 'Yontere',
  weekNumberLabel: 'Yontere {week}',
  rangeStartSelected: 'Ñalawma fuɗɗorde suɓaama: {date}',
  selectedRange: { one: '{start} haa {end}, {count} ñalnde', other: '{start} haa {end}, {count} ñalɗe' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'hhhh',
  monthPlaceholder: 'll',
  dayPlaceholder: 'ññ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'subaka',
  yearLabel: 'hitaande',
  monthLabel: 'lewru',
  dayLabel: 'ñalnde',
  hourLabel: 'waktu',
  minuteLabel: 'hojomaare',
  secondLabel: 'kinƴere',
  dayPeriodLabel: 'subaka/kikiiɗe',
  empty: 'Meho',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Suɓo ñalawma',
  chooseDateTime: 'Suɓo ñalawma e waktu',
  clear: 'Laɓɓin',
  close: 'Uddu',
  time: 'Waktu',
  timeList: 'Waktuuji',
  rangeUnderflow: 'Suɓo {min} walla ko ɓaawo ɗum.',
  rangeOverflow: 'Suɓo {max} walla ko adii ɗum.',
  unavailable: 'Ñalawma oo waawaa suɓeede.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Suɓo ñalawma fuɗɗorde e timmorde',
  startDate: 'Ñalawma fuɗɗorde',
  endDate: 'Ñalawma timmorde',
  presets: 'Suɓaaɗe heblaaɗe',
  apply: 'Huutoro',
  cancel: 'Haaytu',
  clear: 'Laɓɓin',
  selectedDays: { one: '{count} ñalnde', other: '{count} ñalɗe' },
  noRange: 'Alaa ñalawmaaji suɓaaɗi',
  rangeUnderflow: 'Suɓo {min} walla ko ɓaawo ɗum.',
  rangeOverflow: 'Suɓo {max} walla ko adii ɗum.',
  tooShort: { one: 'Suɓo {min} ñalnde, ko famɗi fof.', other: 'Suɓo {min} ñalɗe, ko famɗi fof.' },
  tooLong: { one: 'Suɓo {max} ñalnde, ko ɓuri fof.', other: 'Suɓo {max} ñalɗe, ko ɓuri fof.' },
  reversed: 'Ñalawma timmorde ina adii ñalawma fuɗɗorde.',
  unavailable: 'Ñalawmaaji suɓaaɗi ɗii ina njogii ñalawma mo waawaa suɓeede.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Suɓo waktu',
  clear: 'Laɓɓin',
  timeList: 'Waktuuji',
  rangeUnderflow: 'Suɓo {min} walla ko ɓaawo ɗum.',
  rangeOverflow: 'Suɓo {max} walla ko adii ɗum.',
  unavailable: 'Waktu oo waawaa suɓeede.',
});
