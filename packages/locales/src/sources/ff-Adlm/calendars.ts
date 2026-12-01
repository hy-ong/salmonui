// Pular (Adlam) text of the @salmonui/calendars families. The plural form
// "one" covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: '𞤂𞤫𞤱𞤪𞤵 𞤬𞤫𞤰𞥆𞤵𞤲𞥋𞤣𞤵',
  nextMonth: '𞤂𞤫𞤱𞤪𞤵 𞤢𞤪𞤢𞤴𞤲𞥋𞤣𞤵',
  previousYear: '𞤖𞤭𞤼𞤢𞥄𞤲𞥋𞤣𞤫 𞤬𞤫𞤰𞥆𞤵𞤲𞥋𞤣𞤫',
  nextYear: '𞤖𞤭𞤼𞤢𞥄𞤲𞥋𞤣𞤫 𞤢𞤪𞤮𞥅𞤪𞤫',
  previousDecade: '𞤁𞤵𞥅𞤩𞤭 𞤧𞤢𞤨𞥆𞤮 𞤬𞤫𞤰𞥆𞤵𞤯𞤭',
  nextDecade: '𞤁𞤵𞥅𞤩𞤭 𞤧𞤢𞤨𞥆𞤮 𞤢𞤪𞤮𞥅𞤯𞤭',
  today: '𞤖𞤢𞤲𞥋𞤣𞤫',
  weekNumber: '𞤒𞤼',
  weekNumberHeader: '𞤒𞤮𞤲𞤼𞤫𞤪𞤫',
  weekNumberLabel: '𞤒𞤮𞤲𞤼𞤫𞤪𞤫 {week}',
  rangeStartSelected: '{date} 𞤧𞤵𞤩𞤢𞥄𞤥𞤢 𞤲𞤮 𞤻𞤢𞤤𞤢𞤱𞤥𞤢 𞤬𞤵𞤯𞥆𞤮𞤪𞤣𞤫',
  selectedRange: { one: '{start} 𞤸𞤢𞥄 {end}⹁ {count} 𞤻𞤢𞤤𞥆𞤢𞤤', other: '{start} 𞤸𞤢𞥄 {end}⹁ {count} 𞤻𞤢𞤤𞥆𞤫' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: '𞤸𞤸𞤸𞤸',
  monthPlaceholder: '𞤤𞤤',
  dayPlaceholder: '𞤻𞤻',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: '𞤀𞤎',
  yearLabel: '𞤸𞤭𞤼𞤢𞥄𞤲𞥋𞤣𞤫',
  monthLabel: '𞤤𞤫𞤱𞤪𞤵',
  dayLabel: '𞤻𞤢𞤤𞤢𞥄𞤲𞥋𞤣𞤫',
  hourLabel: '𞤲𞥋𞤶𞤢𞤥𞤲𞥋𞤣𞤭',
  minuteLabel: '𞤸𞤮𞤶𞤮𞤥𞤢𞥄𞤪𞤫',
  secondLabel: '𞤳𞤭𞤲𞤰𞤫𞤪𞤫',
  dayPeriodLabel: '𞤀𞤎/𞤇𞤎',
  empty: '𞤃𞤫𞤸𞤮',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: '𞤅𞤵𞤩𞤮 𞤻𞤢𞤤𞤢𞤱𞤥𞤢',
  chooseDateTime: '𞤅𞤵𞤩𞤮 𞤻𞤢𞤤𞤢𞤱𞤥𞤢 𞤫 𞤱𞤢𞤳𞤼𞤵',
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
  close: '𞤓𞤣𞥆𞤵',
  time: '𞤏𞤢𞤳𞤼𞤵',
  timeList: '𞤏𞤢𞤳𞤼𞤵𞥅𞤶𞤭',
  rangeUnderflow: '𞤅𞤵𞤩𞤮 {min} 𞤥𞤢𞥄 𞤳𞤮 𞤩𞤢𞥄𞤱𞤮 𞤥𞤵𞤲.',
  rangeOverflow: '𞤅𞤵𞤩𞤮 {max} 𞤥𞤢𞥄 𞤳𞤮 𞤢𞤣𞤭𞥅 𞤥𞤵𞤲.',
  unavailable: '𞤙𞤢𞤤𞤢𞤱𞤥𞤢 𞤮𞥅 𞤱𞤢𞥄𞤱𞤢𞥄 𞤧𞤵𞤩𞤫𞥅𞤣𞤫.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '𞤅𞤵𞤩𞤮 𞤻𞤢𞤤𞤢𞤱𞤥𞤢 𞤬𞤵𞤯𞥆𞤮𞤪𞤣𞤫 𞤫 𞤼𞤭𞤥𞥆𞤮𞤪𞤣𞤫',
  startDate: '𞤙𞤢𞤤𞤢𞤱𞤥𞤢 𞤬𞤵𞤯𞥆𞤮𞤪𞤣𞤫',
  endDate: '𞤙𞤢𞤤𞤢𞤱𞤥𞤢 𞤼𞤭𞤥𞥆𞤮𞤪𞤣𞤫',
  presets: '𞤅𞤵𞤩𞤢𞥄𞤯𞤫 𞤥𞤮𞤰𞥆𞤭𞤲𞤢𞥄𞤯𞤫',
  apply: '𞤖𞤵𞥅𞤼𞤮𞤪𞤮',
  cancel: '𞤖𞤢𞥄𞤴𞤼𞤵',
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
  selectedDays: { one: '{count} 𞤻𞤢𞤤𞥆𞤢𞤤', other: '{count} 𞤻𞤢𞤤𞥆𞤫' },
  noRange: '𞤀𞤤𞤢𞥄 𞤻𞤢𞤤𞤢𞤱𞤥𞤢𞥄𞤶𞤭 𞤧𞤵𞤩𞤢𞥄𞤯𞤭',
  rangeUnderflow: '𞤅𞤵𞤩𞤮 {min} 𞤥𞤢𞥄 𞤳𞤮 𞤩𞤢𞥄𞤱𞤮 𞤥𞤵𞤲.',
  rangeOverflow: '𞤅𞤵𞤩𞤮 {max} 𞤥𞤢𞥄 𞤳𞤮 𞤢𞤣𞤭𞥅 𞤥𞤵𞤲.',
  tooShort: { one: '𞤅𞤵𞤩𞤮 {min} 𞤻𞤢𞤤𞥆𞤢𞤤⹁ 𞤳𞤮 𞤬𞤢𞤥𞤯𞤭 𞤬𞤮𞤬.', other: '𞤅𞤵𞤩𞤮 {min} 𞤻𞤢𞤤𞥆𞤫⹁ 𞤳𞤮 𞤬𞤢𞤥𞤯𞤭 𞤬𞤮𞤬.' },
  tooLong: { one: '𞤅𞤵𞤩𞤮 {max} 𞤻𞤢𞤤𞥆𞤢𞤤⹁ 𞤳𞤮 𞤩𞤵𞤪𞤭 𞤬𞤮𞤬.', other: '𞤅𞤵𞤩𞤮 {max} 𞤻𞤢𞤤𞥆𞤫⹁ 𞤳𞤮 𞤩𞤵𞤪𞤭 𞤬𞤮𞤬.' },
  reversed: '𞤙𞤢𞤤𞤢𞤱𞤥𞤢 𞤼𞤭𞤥𞥆𞤮𞤪𞤣𞤫 𞤭𞤲𞤢 𞤢𞤣𞤭𞥅 𞤻𞤢𞤤𞤢𞤱𞤥𞤢 𞤬𞤵𞤯𞥆𞤮𞤪𞤣𞤫.',
  unavailable: '𞤙𞤢𞤤𞤢𞤱𞤥𞤢𞥄𞤶𞤭 𞤧𞤵𞤩𞤢𞥄𞤯𞤭 𞤯𞤭𞥅 𞤭𞤲𞤢 𞤲𞥋𞤶𞤮𞤺𞤭𞥅 𞤻𞤢𞤤𞤢𞤱𞤥𞤢 𞤥𞤮 𞤱𞤢𞥄𞤱𞤢𞥄 𞤧𞤵𞤩𞤫𞥅𞤣𞤫.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: '𞤅𞤵𞤩𞤮 𞤱𞤢𞤳𞤼𞤵',
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
  timeList: '𞤏𞤢𞤳𞤼𞤵𞥅𞤶𞤭',
  rangeUnderflow: '𞤅𞤵𞤩𞤮 {min} 𞤥𞤢𞥄 𞤳𞤮 𞤩𞤢𞥄𞤱𞤮 𞤥𞤵𞤲.',
  rangeOverflow: '𞤅𞤵𞤩𞤮 {max} 𞤥𞤢𞥄 𞤳𞤮 𞤢𞤣𞤭𞥅 𞤥𞤵𞤲.',
  unavailable: '𞤏𞤢𞤳𞤼𞤵 𞤮𞥅 𞤱𞤢𞥄𞤱𞤢𞥄 𞤧𞤵𞤩𞤫𞥅𞤣𞤫.',
});
