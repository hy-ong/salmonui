// Central Kurdish (Sorani) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'مانگی پێشوو',
  nextMonth: 'مانگی داھاتوو',
  previousYear: 'ساڵی پێشوو',
  nextYear: 'ساڵی داھاتوو',
  previousDecade: 'دەیەی پێشوو',
  nextDecade: 'دەیەی داھاتوو',
  today: 'ئەمڕۆ',
  weekNumber: 'ھەفتە',
  weekNumberHeader: 'ھەفتە',
  weekNumberLabel: 'ھەفتەی {week}',
  rangeStartSelected: '{date} وەک بەرواری دەستپێک دیاریکرا',
  selectedRange: '{start} تا {end}، {count} ڕۆژ',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ساڵ',
  monthPlaceholder: 'مانگ',
  dayPlaceholder: 'ڕۆژ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ب.ن',
  yearLabel: 'ساڵ',
  monthLabel: 'مانگ',
  dayLabel: 'ڕۆژ',
  hourLabel: 'کاتژمێر',
  minuteLabel: 'خولەک',
  secondLabel: 'چرکە',
  dayPeriodLabel: 'ب.ن/د.ن',
  empty: 'بەتاڵ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'بەروار ھەڵبژێرە',
  chooseDateTime: 'بەروار و کات ھەڵبژێرە',
  clear: 'پاککردنەوە',
  close: 'داخستن',
  time: 'کات',
  timeList: 'کاتەکان',
  rangeUnderflow: '{min} یان دواتر ھەڵبژێرە.',
  rangeOverflow: '{max} یان پێشتر ھەڵبژێرە.',
  unavailable: 'ئەم بەروارە بەردەست نییە.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ماوەی بەروار ھەڵبژێرە',
  startDate: 'بەرواری دەستپێک',
  endDate: 'بەرواری کۆتایی',
  presets: 'ماوە ئامادەکراوەکان',
  apply: 'جێبەجێکردن',
  cancel: 'ھەڵوەشاندنەوە',
  clear: 'پاککردنەوە',
  selectedDays: '{count} ڕۆژ',
  noRange: 'ھیچ ماوەیەک دیاری نەکراوە',
  rangeUnderflow: '{min} یان دواتر ھەڵبژێرە.',
  rangeOverflow: '{max} یان پێشتر ھەڵبژێرە.',
  tooShort: 'لانیکەم {min} ڕۆژ ھەڵبژێرە.',
  tooLong: 'لانیزۆر {max} ڕۆژ ھەڵبژێرە.',
  reversed: 'بەرواری کۆتایی پێش بەرواری دەستپێکە.',
  unavailable: 'ماوەکە بەروارێک لەخۆدەگرێت کە بەردەست نییە.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'کات ھەڵبژێرە',
  clear: 'پاککردنەوە',
  timeList: 'کاتەکان',
  rangeUnderflow: '{min} یان دواتر ھەڵبژێرە.',
  rangeOverflow: '{max} یان پێشتر ھەڵبژێرە.',
  unavailable: 'ئەم کاتە بەردەست نییە.',
});
