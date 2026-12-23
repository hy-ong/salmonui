// Amharic text of the @salmonui/calendars families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ቀዳሚ ወር',
  nextMonth: 'ቀጣይ ወር',
  previousYear: 'ቀዳሚ ዓመት',
  nextYear: 'ቀጣይ ዓመት',
  previousDecade: 'ቀዳሚ አሥር ዓመት',
  nextDecade: 'ቀጣይ አሥር ዓመት',
  today: 'ዛሬ',
  quarterLabel: 'ሩብ {quarter}',
  weekNumber: 'ሳምንት',
  weekNumberHeader: 'ሳምንት',
  weekNumberLabel: 'ሳምንት {week}',
  rangeStartSelected: 'የመጀመሪያ ቀን ተመርጧል፦ {date}',
  rangeEndSelected: 'የማብቂያ ቀን ተመርጧል፦ {date}',
  selectedRange: { one: 'ከ{start} እስከ {end}፣ {count} ቀን', other: 'ከ{start} እስከ {end}፣ {count} ቀናት' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ዓዓዓዓ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ወወ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ቀቀ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ጥዋት',
  yearLabel: 'ዓመት',
  quarterLabel: 'ሩብ',
  monthLabel: 'ወር',
  weekLabel: 'ሳምንት',
  dayLabel: 'ቀን',
  hourLabel: 'ሰዓት',
  minuteLabel: 'ደቂቃ',
  secondLabel: 'ሰከንድ',
  dayPeriodLabel: 'ጥዋት/ከሰዓት',
  empty: 'ባዶ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ቀን ምረጥ',
  chooseDateTime: 'ቀን እና ሰዓት ምረጥ',
  clear: 'አጽዳ',
  close: 'ዝጋ',
  time: 'ሰዓት',
  timeList: 'የሰዓት ዝርዝር',
  rangeUnderflow: '{min} ወይም ከዚያ በኋላ ያለ ይምረጡ።',
  rangeOverflow: '{max} ወይም ከዚያ በፊት ያለ ይምረጡ።',
  unavailable: 'ይህ ቀን አይገኝም።',
  now: 'አሁን',
  apply: 'ተግብር',
  cancel: 'ይቅር',
  presets: 'ቅድመ-ቅምጦች',
  removeDate: 'አስወግድ፦ {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'የቀን ክልል ምረጥ',
  startDate: 'የመጀመሪያ ቀን',
  endDate: 'የማብቂያ ቀን',
  startTime: 'የመጀመሪያ ሰዓት',
  endTime: 'የማብቂያ ሰዓት',
  presets: 'ቅድመ-ቅምጦች',
  apply: 'ተግብር',
  cancel: 'ይቅር',
  clear: 'አጽዳ',
  selectedDays: { one: '{count} ቀን', other: '{count} ቀናት' },
  noRange: 'ምንም ክልል አልተመረጠም',
  rangeUnderflow: '{min} ወይም ከዚያ በኋላ ያለ ይምረጡ።',
  rangeOverflow: '{max} ወይም ከዚያ በፊት ያለ ይምረጡ።',
  tooShort: { one: 'ቢያንስ {min} ቀን ይምረጡ።', other: 'ቢያንስ {min} ቀናት ይምረጡ።' },
  tooLong: { one: 'ቢበዛ {max} ቀን ይምረጡ።', other: 'ቢበዛ {max} ቀናት ይምረጡ።' },
  reversed: 'የማብቂያ ቀኑ ከመጀመሪያ ቀኑ በፊት ነው።',
  unavailable: 'ክልሉ የማይገኝ ቀን ይዟል።',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ሰዓት ምረጥ',
  clear: 'አጽዳ',
  timeList: 'የሰዓት ዝርዝር',
  rangeUnderflow: '{min} ወይም ከዚያ በኋላ ያለ ይምረጡ።',
  rangeOverflow: '{max} ወይም ከዚያ በፊት ያለ ይምረጡ።',
  unavailable: 'ይህ ሰዓት አይገኝም።',
  now: 'አሁን',
  apply: 'ተግብር',
  cancel: 'ይቅር',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ሰዓት ምረጥ',
  startTime: 'የመጀመሪያ ሰዓት',
  endTime: 'የማብቂያ ሰዓት',
  apply: 'ተግብር',
  cancel: 'ይቅር',
  clear: 'አጽዳ',
  now: 'አሁን',
  presets: 'ቅድመ-ቅምጦች',
  rangeUnderflow: '{min} ወይም ከዚያ በኋላ ያለ ይምረጡ።',
  rangeOverflow: '{max} ወይም ከዚያ በፊት ያለ ይምረጡ።',
  unavailable: 'ይህ ሰዓት አይገኝም።',
});
