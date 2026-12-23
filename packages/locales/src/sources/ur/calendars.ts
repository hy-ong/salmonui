// Urdu text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'پچھلا مہینہ',
  nextMonth: 'اگلا مہینہ',
  previousYear: 'پچھلا سال',
  nextYear: 'اگلا سال',
  previousDecade: 'پچھلی دہائی',
  nextDecade: 'اگلی دہائی',
  today: 'آج',
  quarterLabel: 'سہ ماہی {quarter}',
  weekNumber: 'ہفتہ',
  weekNumberHeader: 'ہفتہ نمبر',
  weekNumberLabel: 'ہفتہ نمبر {week}',
  rangeStartSelected: 'منتخب تاریخِ آغاز: {date}',
  rangeEndSelected: 'منتخب تاریخِ اختتام: {date}',
  selectedRange: '{start} تا {end}، {count} دن',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'سال',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ماہ',
  weekPlaceholder: '––',
  dayPlaceholder: 'دن',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR writes AM and PM in Latin letters in Urdu.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'سال',
  quarterLabel: 'سہ ماہی',
  monthLabel: 'مہینہ',
  weekLabel: 'ہفتہ',
  dayLabel: 'دن',
  hourLabel: 'گھنٹہ',
  minuteLabel: 'منٹ',
  secondLabel: 'سیکنڈ',
  dayPeriodLabel: 'AM/PM',
  empty: 'خالی',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'تاریخ منتخب کریں',
  chooseDateTime: 'تاریخ اور وقت منتخب کریں',
  clear: 'صاف کریں',
  close: 'بند کریں',
  time: 'وقت',
  timeList: 'اوقات',
  rangeUnderflow: '{min} یا اس کے بعد کی تاریخ منتخب کریں۔',
  rangeOverflow: '{max} یا اس سے پہلے کی تاریخ منتخب کریں۔',
  unavailable: 'یہ تاریخ دستیاب نہیں ہے۔',
  now: 'ابھی',
  apply: 'لاگو کریں',
  cancel: 'منسوخ کریں',
  presets: 'پہلے سے طے شدہ انتخاب',
  removeDate: 'ہٹائیں: {date}',
  moreDates: 'مزید {count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'تاریخوں کی حد منتخب کریں',
  startDate: 'تاریخِ آغاز',
  endDate: 'تاریخِ اختتام',
  startTime: 'وقتِ آغاز',
  endTime: 'وقتِ اختتام',
  presets: 'پہلے سے طے شدہ انتخاب',
  apply: 'لاگو کریں',
  cancel: 'منسوخ کریں',
  clear: 'صاف کریں',
  selectedDays: '{count} دن',
  noRange: 'کوئی حد منتخب نہیں',
  rangeUnderflow: '{min} یا اس کے بعد کی تاریخ منتخب کریں۔',
  rangeOverflow: '{max} یا اس سے پہلے کی تاریخ منتخب کریں۔',
  tooShort: 'کم از کم {min} دن منتخب کریں۔',
  tooLong: 'زیادہ سے زیادہ {max} دن منتخب کریں۔',
  reversed: 'تاریخِ اختتام، تاریخِ آغاز سے پہلے کی ہے۔',
  unavailable: 'اس حد میں ایک غیر دستیاب تاریخ شامل ہے۔',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'وقت منتخب کریں',
  clear: 'صاف کریں',
  timeList: 'اوقات',
  rangeUnderflow: '{min} یا اس کے بعد کا وقت منتخب کریں۔',
  rangeOverflow: '{max} یا اس سے پہلے کا وقت منتخب کریں۔',
  unavailable: 'یہ وقت دستیاب نہیں ہے۔',
  now: 'ابھی',
  apply: 'لاگو کریں',
  cancel: 'منسوخ کریں',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'وقت منتخب کریں',
  startTime: 'وقتِ آغاز',
  endTime: 'وقتِ اختتام',
  apply: 'لاگو کریں',
  cancel: 'منسوخ کریں',
  clear: 'صاف کریں',
  now: 'ابھی',
  presets: 'پہلے سے طے شدہ انتخاب',
  rangeUnderflow: '{min} یا اس کے بعد کا وقت منتخب کریں۔',
  rangeOverflow: '{max} یا اس سے پہلے کا وقت منتخب کریں۔',
  unavailable: 'یہ وقت دستیاب نہیں ہے۔',
});
