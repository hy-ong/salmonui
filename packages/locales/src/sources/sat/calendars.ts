// Santali (Ol Chiki) text of the @salmonui/calendars families. Santali plural
// categories are one, two and other; counted nouns do not change, so the forms
// share one wording. Field names follow the CLDR Santali date fields.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ᱢᱟᱲᱟᱝ ᱪᱟᱸᱫᱚ',
  nextMonth: 'ᱛᱟᱭᱚᱢ ᱪᱟᱸᱫᱚ',
  previousYear: 'ᱢᱟᱲᱟᱝ ᱥᱮᱨᱢᱟ',
  nextYear: 'ᱛᱟᱭᱚᱢ ᱥᱮᱨᱢᱟ',
  previousDecade: 'ᱢᱟᱲᱟᱝ ᱜᱮᱞ ᱥᱮᱨᱢᱟ',
  nextDecade: 'ᱛᱟᱭᱚᱢ ᱜᱮᱞ ᱥᱮᱨᱢᱟ',
  today: 'ᱛᱮᱦᱮᱧ',
  weekNumber: 'ᱦᱟᱯ',
  weekNumberHeader: 'ᱦᱟᱯᱛᱟ',
  weekNumberLabel: 'ᱦᱟᱯᱛᱟ {week}',
  rangeStartSelected: 'ᱮᱛᱦᱚᱵ ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ ᱮᱱᱟ: {date}',
  selectedRange: { one: '{start} – {end}, {count} ᱢᱟᱦᱟ', two: '{start} – {end}, {count} ᱢᱟᱦᱟ', other: '{start} – {end}, {count} ᱢᱟᱦᱟ' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ᱥᱥᱥᱥ',
  monthPlaceholder: 'ᱪᱪ',
  dayPlaceholder: 'ᱢᱢ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR Santali writes the day periods as AM / PM, which the field shows.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ᱥᱮᱨᱢᱟ',
  monthLabel: 'ᱪᱟᱸᱫᱚ',
  dayLabel: 'ᱢᱟᱦᱟ',
  hourLabel: 'ᱴᱟᱲᱟᱝ',
  minuteLabel: 'ᱴᱤᱯᱤᱡ',
  secondLabel: 'ᱴᱤᱨᱤᱡ',
  dayPeriodLabel: 'ᱥᱮᱛᱟᱜ/ᱟᱹᱭᱩᱵ',
  empty: 'ᱠᱷᱟᱹᱞᱤ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ',
  chooseDateTime: 'ᱢᱟᱦᱟ ᱟᱨ ᱚᱠᱛᱚ ᱵᱟᱪᱷᱟᱣ',
  clear: 'ᱢᱮᱴᱟᱣ',
  close: 'ᱵᱚᱸᱫᱚ',
  time: 'ᱚᱠᱛᱚ',
  timeList: 'ᱚᱠᱛᱚ ᱛᱟᱞᱤᱠᱟ',
  rangeUnderflow: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {min} ᱥᱮ ᱚᱱᱟ ᱛᱟᱭᱚᱢ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾',
  rangeOverflow: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {max} ᱥᱮ ᱚᱱᱟ ᱢᱟᱲᱟᱝ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾',
  unavailable: 'ᱱᱚᱶᱟ ᱢᱟᱦᱟ ᱵᱟᱝ ᱧᱟᱢᱚᱜ ᱠᱟᱱᱟ ᱾',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ᱮᱛᱦᱚᱵ ᱟᱨ ᱢᱩᱪᱟᱹᱫ ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ',
  startDate: 'ᱮᱛᱦᱚᱵ ᱢᱟᱦᱟ',
  endDate: 'ᱢᱩᱪᱟᱹᱫ ᱢᱟᱦᱟ',
  presets: 'ᱞᱟᱦᱟ ᱥᱟᱡᱟᱣ',
  apply: 'ᱞᱟᱜᱟᱣ',
  cancel: 'ᱵᱟᱹᱛᱤᱞ',
  clear: 'ᱢᱮᱴᱟᱣ',
  selectedDays: { one: '{count} ᱢᱟᱦᱟ', two: '{count} ᱢᱟᱦᱟ', other: '{count} ᱢᱟᱦᱟ' },
  noRange: 'ᱢᱟᱦᱟ ᱵᱟᱝ ᱵᱟᱪᱷᱟᱣ ᱟᱠᱟᱱᱟ',
  rangeUnderflow: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {min} ᱥᱮ ᱚᱱᱟ ᱛᱟᱭᱚᱢ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾',
  rangeOverflow: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {max} ᱥᱮ ᱚᱱᱟ ᱢᱟᱲᱟᱝ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾',
  tooShort: { one: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {min} ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾', two: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {min} ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾', other: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {min} ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾' },
  tooLong: { one: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {max} ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾', two: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {max} ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾', other: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {max} ᱢᱟᱦᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾' },
  reversed: 'ᱢᱩᱪᱟᱹᱫ ᱢᱟᱦᱟ ᱫᱚ ᱮᱛᱦᱚᱵ ᱢᱟᱦᱟ ᱠᱷᱚᱱ ᱢᱟᱲᱟᱝ ᱨᱮ ᱢᱮᱱᱟᱜᱼᱟ ᱾',
  unavailable: 'ᱵᱟᱪᱷᱟᱣ ᱟᱠᱟᱱ ᱢᱟᱦᱟ ᱛᱟᱞᱟ ᱨᱮ ᱵᱟᱝ ᱧᱟᱢᱚᱜ ᱢᱟᱦᱟ ᱢᱮᱱᱟᱜᱼᱟ ᱾',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ᱚᱠᱛᱚ ᱵᱟᱪᱷᱟᱣ',
  clear: 'ᱢᱮᱴᱟᱣ',
  timeList: 'ᱚᱠᱛᱚ ᱛᱟᱞᱤᱠᱟ',
  rangeUnderflow: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {min} ᱥᱮ ᱚᱱᱟ ᱛᱟᱭᱚᱢ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾',
  rangeOverflow: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {max} ᱥᱮ ᱚᱱᱟ ᱢᱟᱲᱟᱝ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱾',
  unavailable: 'ᱱᱚᱶᱟ ᱚᱠᱛᱚ ᱵᱟᱝ ᱧᱟᱢᱚᱜ ᱠᱟᱱᱟ ᱾',
});
