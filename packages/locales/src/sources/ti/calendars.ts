// Tigrinya text of the @salmonui/calendars families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ዝሓለፈ ወርሒ',
  nextMonth: 'ዝቕጽል ወርሒ',
  previousYear: 'ዝሓለፈ ዓመት',
  nextYear: 'ዝቕጽል ዓመት',
  previousDecade: 'ዝሓለፈ ዓሰርተ ዓመት',
  nextDecade: 'ዝቕጽል ዓሰርተ ዓመት',
  today: 'ሎሚ',
  weekNumber: 'ሰሙ',
  weekNumberHeader: 'ሰሙን',
  weekNumberLabel: 'ሰሙን {week}',
  rangeStartSelected: 'ዝተመርጸ ናይ መጀመርታ ዕለት፦ {date}',
  selectedRange: { one: 'ካብ {start} ክሳብ {end}፣ {count} መዓልቲ', other: 'ካብ {start} ክሳብ {end}፣ {count} መዓልታት' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ዓዓዓዓ',
  monthPlaceholder: 'ወወ',
  dayPlaceholder: 'መመ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ቅ.ቀ.',
  yearLabel: 'ዓመት',
  monthLabel: 'ወርሒ',
  dayLabel: 'መዓልቲ',
  hourLabel: 'ሰዓት',
  minuteLabel: 'ደቒቕ',
  secondLabel: 'ካልኢት',
  dayPeriodLabel: 'ቅ.ቀ./ድ.ቀ.',
  empty: 'ባዶ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ዕለት ምምራጽ',
  chooseDateTime: 'ዕለትን ሰዓትን ምምራጽ',
  clear: 'ምጽራይ',
  close: 'ምዕጻው',
  time: 'ሰዓት',
  timeList: 'ዝርዝር ሰዓታት',
  rangeUnderflow: '{min} ወይ ድሕሪኡ ዘሎ ምረጹ።',
  rangeOverflow: '{max} ወይ ቅድሚኡ ዘሎ ምረጹ።',
  unavailable: 'እዚ ዕለት እዚ ክምረጽ ኣይክእልን።',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ናይ ዕለታት ክልል ምምራጽ',
  startDate: 'ናይ መጀመርታ ዕለት',
  endDate: 'ናይ መወዳእታ ዕለት',
  presets: 'ቅሩባት ምርጫታት',
  apply: 'ምትግባር',
  cancel: 'ምስራዝ',
  clear: 'ምጽራይ',
  selectedDays: { one: '{count} መዓልቲ', other: '{count} መዓልታት' },
  noRange: 'ዝተመርጸ ክልል የለን',
  rangeUnderflow: '{min} ወይ ድሕሪኡ ዘሎ ምረጹ።',
  rangeOverflow: '{max} ወይ ቅድሚኡ ዘሎ ምረጹ።',
  tooShort: { one: 'እንተወሓደ {min} መዓልቲ ምረጹ።', other: 'እንተወሓደ {min} መዓልታት ምረጹ።' },
  tooLong: { one: 'እንተበዝሐ {max} መዓልቲ ምረጹ።', other: 'እንተበዝሐ {max} መዓልታት ምረጹ።' },
  reversed: 'ናይ መወዳእታ ዕለት ቅድሚ ናይ መጀመርታ ዕለት እዩ።',
  unavailable: 'ኣብቲ ክልል ክምረጽ ዘይክእል ዕለት ኣሎ።',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ሰዓት ምምራጽ',
  clear: 'ምጽራይ',
  timeList: 'ዝርዝር ሰዓታት',
  rangeUnderflow: '{min} ወይ ድሕሪኡ ዘሎ ምረጹ።',
  rangeOverflow: '{max} ወይ ቅድሚኡ ዘሎ ምረጹ።',
  unavailable: 'እዚ ሰዓት እዚ ክምረጽ ኣይክእልን።',
});
