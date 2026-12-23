// Igbo text of the @salmonui/calendars families. Igbo has no plural forms:
// the number follows the noun.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ọnwa gara aga',
  nextMonth: 'Ọnwa na-abịa',
  previousYear: 'Afọ gara aga',
  nextYear: 'Afọ na-abịa',
  previousDecade: 'Afọ iri gara aga',
  nextDecade: 'Afọ iri na-abịa',
  today: 'Taa',
  quarterLabel: 'Ọnwa atọ nke {quarter}',
  weekNumber: 'Izu',
  weekNumberHeader: 'Izu',
  weekNumberLabel: 'Izu {week}',
  rangeStartSelected: 'A họrọla {date} ka ọ bụrụ ụbọchị mmalite',
  rangeEndSelected: 'A họrọla {date} ka ọ bụrụ ụbọchị njedebe',
  selectedRange: '{start} ruo {end}, ụbọchị {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  // a = afọ (year), ọ = ọnwa (month), ụ = ụbọchị (day).
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ọọ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ụụ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'N’ụtụtụ',
  yearLabel: 'afọ',
  quarterLabel: 'ọnwa atọ n’afọ',
  monthLabel: 'ọnwa',
  weekLabel: 'izu',
  dayLabel: 'ụbọchị',
  hourLabel: 'elekere',
  minuteLabel: 'nkeji',
  secondLabel: 'sekọnd',
  dayPeriodLabel: 'N’ụtụtụ/N’abalị',
  empty: 'Tọgbọ chakoo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Họrọ ụbọchị',
  chooseDateTime: 'Họrọ ụbọchị na oge',
  clear: 'Kpochapụ',
  close: 'Mechie',
  time: 'Oge',
  timeList: 'Ndepụta oge',
  rangeUnderflow: 'Họrọ {min} ma ọ bụ nke na-eso ya.',
  rangeOverflow: 'Họrọ {max} ma ọ bụ nke bu ya ụzọ.',
  unavailable: 'A gaghị ahọrọli ụbọchị a.',
  now: 'Ugbu a',
  apply: 'Tinye n’ọrụ',
  cancel: 'Kagbuo',
  presets: 'Nhọrọ a kwadebere',
  removeDate: 'Wepụ {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Họrọ oge site n’ụbọchị ruo n’ụbọchị',
  startDate: 'Ụbọchị mmalite',
  endDate: 'Ụbọchị njedebe',
  startTime: 'Oge mmalite',
  endTime: 'Oge njedebe',
  presets: 'Nhọrọ a kwadebere',
  apply: 'Tinye n’ọrụ',
  cancel: 'Kagbuo',
  clear: 'Kpochapụ',
  selectedDays: 'Ụbọchị {count}',
  noRange: 'A họrọbeghị oge ọ bụla',
  rangeUnderflow: 'Họrọ {min} ma ọ bụ nke na-eso ya.',
  rangeOverflow: 'Họrọ {max} ma ọ bụ nke bu ya ụzọ.',
  tooShort: 'Họrọ opekata mpe ụbọchị {min}.',
  tooLong: 'Họrọ ihe na-akarịghị ụbọchị {max}.',
  reversed: 'Ụbọchị njedebe bu ụbọchị mmalite ụzọ.',
  unavailable: 'E nwere ụbọchị a na-agaghị ahọrọli n’oge a họọrọ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Họrọ oge',
  clear: 'Kpochapụ',
  timeList: 'Ndepụta oge',
  rangeUnderflow: 'Họrọ {min} ma ọ bụ oge na-eso ya.',
  rangeOverflow: 'Họrọ {max} ma ọ bụ oge bu ya ụzọ.',
  unavailable: 'A gaghị ahọrọli oge a.',
  now: 'Ugbu a',
  apply: 'Tinye n’ọrụ',
  cancel: 'Kagbuo',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Họrọ oge',
  startTime: 'Oge mmalite',
  endTime: 'Oge njedebe',
  apply: 'Tinye n’ọrụ',
  cancel: 'Kagbuo',
  clear: 'Kpochapụ',
  now: 'Ugbu a',
  presets: 'Nhọrọ a kwadebere',
  rangeUnderflow: 'Họrọ {min} ma ọ bụ oge na-eso ya.',
  rangeOverflow: 'Họrọ {max} ma ọ bụ oge bu ya ụzọ.',
  unavailable: 'A gaghị ahọrọli oge a.',
});
