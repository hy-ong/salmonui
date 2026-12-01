// Swampy Cree (syllabics) text of the @salmonui/calendars families. The
// plural form "one" covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ᑳᑮᓯᐸᓂᐤ ᐲᓯᒼ',
  nextMonth: 'ᑳᐯᐃᐢᐸᓂᐤ ᐲᓯᒼ',
  previousYear: 'ᑳᑮᓯᐸᓂᐤ ᐊᐢᑭᕀ',
  nextYear: 'ᑳᐯᐃᐢᐸᓂᐤ ᐊᐢᑭᕀ',
  previousDecade: 'ᑳᑮᓯᐸᓂᕽ ᒥᑖᑕᐦᐟ ᐊᐢᑭᔭ',
  nextDecade: 'ᑳᐯᐃᐢᐸᓂᕽ ᒥᑖᑕᐦᐟ ᐊᐢᑭᔭ',
  today: 'ᐊᓄᐦᐨ ᑮᓯᑳᐤ',
  weekNumber: 'ᐊᔭᒼ',
  weekNumberHeader: 'ᐊᔭᒥᐦᐁᐏᑮᓯᑳᐤ',
  weekNumberLabel: 'ᐊᔭᒥᐦᐁᐏᑮᓯᑳᐤ {week}',
  rangeStartSelected: '{date} ᓇᐘᓲᓇᒥᐤ ᐁᒫᒋᐸᓂᕽ',
  selectedRange: { one: '{start} ᐃᐢᑯ {end}, {count} ᑮᓯᑳᐤ', other: '{start} ᐃᐢᑯ {end}, {count} ᑮᓯᑳᐘ' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ᐊᐊᐊᐊ',
  monthPlaceholder: 'ᐲᐲ',
  dayPlaceholder: 'ᑮᑮ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ᐊᒼ',
  yearLabel: 'ᐊᐢᑭᕀ',
  monthLabel: 'ᐲᓯᒼ',
  dayLabel: 'ᑮᓯᑳᐤ',
  hourLabel: 'ᑎᐸᐦᐃᑲᐣ',
  minuteLabel: 'ᑎᐸᐦᐃᑲᓂᐢ',
  secondLabel: 'ᐊᐱᓰᐢᑎᐸᐦᐃᑲᓂᐢ',
  dayPeriodLabel: 'ᐊᒼ/ᐲᒼ',
  empty: 'ᓇᒪ ᑮᑲᐧᕀ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ᓇᐘᓲᓇ ᑮᓯᑳᐤ',
  chooseDateTime: 'ᓇᐘᓲᓇ ᑮᓯᑳᐤ ᐁᑲᐧ ᑎᐸᐦᐃᑲᐣ',
  clear: 'ᑳᓰᓇ',
  close: 'ᑭᐸᐦᐊ',
  time: 'ᑎᐸᐦᐃᑲᐣ',
  timeList: 'ᑎᐸᐦᐃᑲᓇ',
  rangeUnderflow: 'ᓇᐘᓲᓇ {min} ᐊᐦᐴ ᑳᐅᑖᐦᑫᐠ᙮',
  rangeOverflow: 'ᓇᐘᓲᓇ {max} ᐊᐦᐴ ᑳᓃᑳᓀᐠ᙮',
  unavailable: 'ᒨᓇ ᐆᒪ ᑮᓯᑳᐤ ᑮᓇᐘᓲᓈᑌᐤ᙮',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ᓇᐘᓲᓇ ᑳᒫᒋᐸᓂᕽ ᐁᑲᐧ ᑳᐃᐢᑫᐧᐸᓂᕽ',
  startDate: 'ᑳᒫᒋᐸᓂᕽ ᑮᓯᑳᐤ',
  endDate: 'ᑳᐃᐢᑫᐧᐸᓂᕽ ᑮᓯᑳᐤ',
  presets: 'ᑳᑮᓯᐅᐢᒋᑳᑌᑭ',
  apply: 'ᐋᐸᒋᐦᑕ',
  cancel: 'ᐴᓂ',
  clear: 'ᑳᓰᓇ',
  selectedDays: { one: '{count} ᑮᓯᑳᐤ', other: '{count} ᑮᓯᑳᐘ' },
  noRange: 'ᒨᓇ ᑮᑲᐧᕀ ᓇᐘᓲᓇᒥᐤ',
  rangeUnderflow: 'ᓇᐘᓲᓇ {min} ᐊᐦᐴ ᑳᐅᑖᐦᑫᐠ᙮',
  rangeOverflow: 'ᓇᐘᓲᓇ {max} ᐊᐦᐴ ᑳᓃᑳᓀᐠ᙮',
  tooShort: { one: 'ᓇᐘᓲᓇ {min} ᑮᓯᑳᐤ ᐊᐦᐴ ᐊᔨᐚᐠ᙮', other: 'ᓇᐘᓲᓇ {min} ᑮᓯᑳᐘ ᐊᐦᐴ ᐊᔨᐚᐠ᙮' },
  tooLong: { one: 'ᓇᐘᓲᓇ {max} ᑮᓯᑳᐤ ᐊᐦᐴ ᓇᐘᐨ ᐊᐱᓰᐢ᙮', other: 'ᓇᐘᓲᓇ {max} ᑮᓯᑳᐘ ᐊᐦᐴ ᓇᐘᐨ ᐊᐱᓰᐢ᙮' },
  reversed: 'ᑳᐃᐢᑫᐧᐸᓂᕽ ᑮᓯᑳᐤ ᓃᑳᐣ ᐃᐦᑕᑯᐣ ᐃᐢᐲᕽ ᑳᒫᒋᐸᓂᕽ᙮',
  unavailable: 'ᐯᔭᐠ ᑮᓯᑳᐤ ᐆᑌ ᒨᓇ ᑮᓇᐘᓲᓈᑌᐤ᙮',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ᓇᐘᓲᓇ ᑎᐸᐦᐃᑲᐣ',
  clear: 'ᑳᓰᓇ',
  timeList: 'ᑎᐸᐦᐃᑲᓇ',
  rangeUnderflow: 'ᓇᐘᓲᓇ {min} ᐊᐦᐴ ᑳᐅᑖᐦᑫᐠ᙮',
  rangeOverflow: 'ᓇᐘᓲᓇ {max} ᐊᐦᐴ ᑳᓃᑳᓀᐠ᙮',
  unavailable: 'ᒨᓇ ᐆᒪ ᑎᐸᐦᐃᑲᐣ ᑮᓇᐘᓲᓈᑌᐤ᙮',
});
