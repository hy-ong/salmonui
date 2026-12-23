// fa text of the @salmonui/calendars families (see ../fa.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ماه قبل',
  nextMonth: 'ماه بعد',
  previousYear: 'سال قبل',
  nextYear: 'سال بعد',
  previousDecade: 'دههٔ قبل',
  nextDecade: 'دههٔ بعد',
  today: 'امروز',
  quarterLabel: 'سه‌ماههٔ {quarter}',
  weekNumber: 'هفته',
  weekNumberHeader: 'هفته',
  weekNumberLabel: 'هفتهٔ {week}',
  rangeStartSelected: 'تاریخ شروع انتخاب‌شده: {date}',
  rangeEndSelected: 'تاریخ پایان انتخاب‌شده: {date}',
  selectedRange: { one: 'از {start} تا {end}، {count} روز', other: 'از {start} تا {end}، {count} روز' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'سال',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ماه',
  weekPlaceholder: '––',
  dayPlaceholder: 'روز',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ق.ظ.',
  yearLabel: 'سال',
  quarterLabel: 'سه‌ماهه',
  monthLabel: 'ماه',
  weekLabel: 'هفته',
  dayLabel: 'روز',
  hourLabel: 'ساعت',
  minuteLabel: 'دقیقه',
  secondLabel: 'ثانیه',
  dayPeriodLabel: 'ق.ظ./ب.ظ.',
  empty: 'خالی',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'انتخاب تاریخ',
  chooseDateTime: 'انتخاب تاریخ و زمان',
  clear: 'پاک کردن',
  close: 'بستن',
  time: 'زمان',
  timeList: 'زمان‌ها',
  rangeUnderflow: 'لطفاً {min} یا بعد از آن را انتخاب کنید.',
  rangeOverflow: 'لطفاً {max} یا قبل از آن را انتخاب کنید.',
  unavailable: 'این تاریخ در دسترس نیست.',
  now: 'اکنون',
  apply: 'اعمال',
  cancel: 'لغو',
  presets: 'گزینه‌های آماده',
  removeDate: 'برداشتن {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'انتخاب بازهٔ تاریخ',
  startDate: 'تاریخ شروع',
  endDate: 'تاریخ پایان',
  startTime: 'زمان شروع',
  endTime: 'زمان پایان',
  presets: 'بازه‌های آماده',
  apply: 'اعمال',
  cancel: 'لغو',
  clear: 'پاک کردن',
  selectedDays: { one: '{count} روز', other: '{count} روز' },
  noRange: 'بازه‌ای انتخاب نشده است',
  rangeUnderflow: 'لطفاً {min} یا بعد از آن را انتخاب کنید.',
  rangeOverflow: 'لطفاً {max} یا قبل از آن را انتخاب کنید.',
  tooShort: 'لطفاً حداقل {min} روز انتخاب کنید.',
  tooLong: 'لطفاً حداکثر {max} روز انتخاب کنید.',
  reversed: 'تاریخ پایان قبل از تاریخ شروع است.',
  unavailable: 'این بازه شامل تاریخی است که در دسترس نیست.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'انتخاب زمان',
  clear: 'پاک کردن',
  timeList: 'زمان‌ها',
  rangeUnderflow: 'لطفاً {min} یا بعد از آن را انتخاب کنید.',
  rangeOverflow: 'لطفاً {max} یا قبل از آن را انتخاب کنید.',
  unavailable: 'این زمان در دسترس نیست.',
  now: 'اکنون',
  apply: 'اعمال',
  cancel: 'لغو',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'انتخاب زمان',
  startTime: 'زمان شروع',
  endTime: 'زمان پایان',
  apply: 'اعمال',
  cancel: 'لغو',
  clear: 'پاک کردن',
  now: 'اکنون',
  presets: 'بازه‌های آماده',
  rangeUnderflow: 'لطفاً {min} یا بعد از آن را انتخاب کنید.',
  rangeOverflow: 'لطفاً {max} یا قبل از آن را انتخاب کنید.',
  unavailable: 'این زمان در دسترس نیست.',
});
