// Coptic (Bohairic) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ⲡⲓⲁⲃⲟⲧ ⲉⲧⲁϥⲥⲓⲛⲓ',
  nextMonth: 'ⲡⲓⲁⲃⲟⲧ ⲉⲑⲛⲏⲟⲩ',
  previousYear: 'ϯⲣⲟⲙⲡⲓ ⲉⲧⲁⲥⲥⲓⲛⲓ',
  nextYear: 'ϯⲣⲟⲙⲡⲓ ⲉⲑⲛⲏⲟⲩ',
  previousDecade: 'ⲡⲓⲙⲏⲧ ⲛⲣⲟⲙⲡⲓ ⲉⲧⲁⲩⲥⲓⲛⲓ',
  nextDecade: 'ⲡⲓⲙⲏⲧ ⲛⲣⲟⲙⲡⲓ ⲉⲑⲛⲏⲟⲩ',
  today: 'ⲫⲟⲟⲩ',
  weekNumber: 'ⲥⲁⲃ.',
  weekNumberHeader: 'ⲥⲁⲃⲃⲁⲧⲟⲛ',
  weekNumberLabel: 'ⲥⲁⲃⲃⲁⲧⲟⲛ {week}',
  rangeStartSelected: 'ⲡⲓⲥⲟⲩ ⲛⲧⲉ ϯⲁⲣⲭⲏ: {date}',
  selectedRange: 'ⲓⲥϫⲉⲛ {start} ϣⲁ {end}, {count} ⲛⲉϩⲟⲟⲩ',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ⲣⲣⲣⲣ',
  monthPlaceholder: 'ⲁⲁ',
  dayPlaceholder: 'ⲥⲥ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // The segment shows the day period of the fallback locale: there are no Coptic date formats.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ⲣⲟⲙⲡⲓ',
  monthLabel: 'ⲁⲃⲟⲧ',
  dayLabel: 'ⲥⲟⲩ',
  hourLabel: 'ⲟⲩⲛⲟⲩ',
  minuteLabel: 'ⲗⲉⲡⲧⲟⲛ',
  secondLabel: 'ⲉⲝⲏⲕⲟⲥⲧⲟⲛ',
  dayPeriodLabel: 'ϩⲁⲛⲁⲧⲟⲟⲩⲓ/ⲁⲣⲟⲩϩⲓ',
  empty: 'ϣⲟⲩⲓⲧ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ⲥⲱⲧⲡ ⲛⲟⲩⲥⲟⲩ',
  chooseDateTime: 'ⲥⲱⲧⲡ ⲛⲟⲩⲥⲟⲩ ⲛⲉⲙ ⲟⲩⲟⲩⲛⲟⲩ',
  clear: 'ϥⲱⲧⲉ',
  close: 'ϣⲱⲧⲉⲙ',
  time: 'ⲟⲩⲛⲟⲩ',
  timeList: 'ⲛⲓⲟⲩⲛⲟⲩ',
  rangeUnderflow: 'ⲥⲱⲧⲡ ⲓⲥϫⲉⲛ {min} ⲛⲉⲙ ⲥⲁⲫⲁϩⲟⲩ.',
  rangeOverflow: 'ⲥⲱⲧⲡ ϣⲁ {max} ⲛⲉⲙ ϧⲁϫⲱⲥ.',
  unavailable: 'ⲡⲁⲓⲥⲟⲩ ⲙⲙⲟⲛϣϫⲟⲙ ⲉⲥⲟⲧⲡϥ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ⲥⲱⲧⲡ ⲛⲟⲩⲙⲉⲧⲣⲟⲛ ⲛⲥⲟⲩ',
  startDate: 'ⲡⲓⲥⲟⲩ ⲛⲧⲉ ϯⲁⲣⲭⲏ',
  endDate: 'ⲡⲓⲥⲟⲩ ⲛⲧⲉ ⲡϫⲱⲕ',
  presets: 'ϩⲁⲛⲙⲉⲧⲣⲟⲛ ⲉⲧⲥⲉⲃⲧⲱⲧ',
  apply: 'ⲧⲁϫⲣⲟ',
  cancel: 'ⲃⲱⲗ ⲉⲃⲟⲗ',
  clear: 'ϥⲱⲧⲉ',
  selectedDays: '{count} ⲛⲉϩⲟⲟⲩ',
  noRange: 'ⲙⲡⲟⲩⲥⲱⲧⲡ ⲛⲟⲩⲙⲉⲧⲣⲟⲛ',
  rangeUnderflow: 'ⲥⲱⲧⲡ ⲓⲥϫⲉⲛ {min} ⲛⲉⲙ ⲥⲁⲫⲁϩⲟⲩ.',
  rangeOverflow: 'ⲥⲱⲧⲡ ϣⲁ {max} ⲛⲉⲙ ϧⲁϫⲱⲥ.',
  tooShort: 'ⲛⲓⲉϩⲟⲟⲩ ⲉⲧⲉⲕⲛⲁⲥⲟⲧⲡⲟⲩ: ⲉⲗⲁⲭⲓⲥⲧⲟⲛ {min}.',
  tooLong: 'ⲛⲓⲉϩⲟⲟⲩ ⲉⲧⲉⲕⲛⲁⲥⲟⲧⲡⲟⲩ: ⲙⲉⲅⲓⲥⲧⲟⲛ {max}.',
  reversed: 'ⲡⲓⲥⲟⲩ ⲛⲧⲉ ⲡϫⲱⲕ ϣⲟⲡ ϧⲁϫⲉⲛ ⲡⲓⲥⲟⲩ ⲛⲧⲉ ϯⲁⲣⲭⲏ.',
  unavailable: 'ⲟⲩⲟⲛ ⲟⲩⲥⲟⲩ ϧⲉⲛ ⲡⲓⲙⲉⲧⲣⲟⲛ ⲉⲙⲙⲟⲛϣϫⲟⲙ ⲉⲥⲟⲧⲡϥ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ⲥⲱⲧⲡ ⲛⲟⲩⲟⲩⲛⲟⲩ',
  clear: 'ϥⲱⲧⲉ',
  timeList: 'ⲛⲓⲟⲩⲛⲟⲩ',
  rangeUnderflow: 'ⲥⲱⲧⲡ ⲓⲥϫⲉⲛ {min} ⲛⲉⲙ ⲥⲁⲫⲁϩⲟⲩ.',
  rangeOverflow: 'ⲥⲱⲧⲡ ϣⲁ {max} ⲛⲉⲙ ϧⲁϫⲱⲥ.',
  unavailable: 'ⲧⲁⲓⲟⲩⲛⲟⲩ ⲙⲙⲟⲛϣϫⲟⲙ ⲉⲥⲟⲧⲡⲥ.',
});
