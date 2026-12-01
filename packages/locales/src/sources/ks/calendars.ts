// Kashmiri (Perso-Arabic) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'گُزرمُت رؠتھ',
  nextMonth: 'یِنہٕ وول رؠتھ',
  previousYear: 'گُزرمُت ؤری',
  nextYear: 'یِنہٕ وول ؤری',
  previousDecade: 'پٔتِم دَہایہِ',
  nextDecade: 'یِنہٕ وٲجِنۍ دَہایہِ',
  today: 'آز',
  weekNumber: 'ہف',
  weekNumberHeader: 'ہَفتہٕ',
  weekNumberLabel: 'ہَفتہٕ {week}',
  rangeStartSelected: 'شروٗعاتی تاریخ ژارنہٕ آیہِ: {date}',
  selectedRange: { one: '{start} پؠٹھٕ {end} تام، {count} دۄہ', other: '{start} پؠٹھٕ {end} تام، {count} دۄہ' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ؤؤؤؤ',
  monthPlaceholder: 'رر',
  dayPlaceholder: 'دد',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ؤری',
  monthLabel: 'رؠتھ',
  dayLabel: 'دۄہ',
  hourLabel: 'گَنٛٹہٕ',
  minuteLabel: 'مِنَٹ',
  secondLabel: 'سیکَنڈ',
  dayPeriodLabel: 'AM/PM',
  empty: 'خٲلی',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'تاریخ ژارِو',
  chooseDateTime: 'تاریخ تہٕ وَقت ژارِو',
  clear: 'صاف کٔرِو',
  close: 'بَنٛد کٔرِو',
  time: 'وَقت',
  timeList: 'وَقتَن ہٕنٛز فہرِست',
  rangeUnderflow: '{min} یا تَمہِ پَتہٕ ژارِو۔',
  rangeOverflow: '{max} یا تَمہِ برۄنٛہہ ژارِو۔',
  unavailable: 'یہِ تاریخ چھےٚ نہٕ دَستیاب۔',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'تاریخَن ہُنٛد دایرٕ ژارِو',
  startDate: 'شروٗعاتی تاریخ',
  endDate: 'آخری تاریخ',
  presets: 'تَیار اِختِیار',
  apply: 'لاگوٗ کٔرِو',
  cancel: 'منسوٗخ کٔرِو',
  clear: 'صاف کٔرِو',
  selectedDays: { one: '{count} دۄہ', other: '{count} دۄہ' },
  noRange: 'کانٛہہ دایرٕ چھُ نہٕ ژارنہٕ آمُت',
  rangeUnderflow: '{min} یا تَمہِ پَتہٕ ژارِو۔',
  rangeOverflow: '{max} یا تَمہِ برۄنٛہہ ژارِو۔',
  tooShort: { one: 'کَم از کَم {min} دۄہ ژارِو۔', other: 'کَم از کَم {min} دۄہ ژارِو۔' },
  tooLong: { one: 'زیادٕ کھۄتہٕ زیادٕ {max} دۄہ ژارِو۔', other: 'زیادٕ کھۄتہٕ زیادٕ {max} دۄہ ژارِو۔' },
  reversed: 'آخری تاریخ چھےٚ شروٗعاتی تاریخِ برۄنٛہہ۔',
  unavailable: 'دایرَس منٛز چھےٚ اَکھ نادَستیاب تاریخ۔',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'وَقت ژارِو',
  clear: 'صاف کٔرِو',
  timeList: 'وَقتَن ہٕنٛز فہرِست',
  rangeUnderflow: '{min} یا تَمہِ پَتہٕ ژارِو۔',
  rangeOverflow: '{max} یا تَمہِ برۄنٛہہ ژارِو۔',
  unavailable: 'یہِ وَقت چھُ نہٕ دَستیاب۔',
});
