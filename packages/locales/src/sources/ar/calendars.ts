// ar text of the @salmonui/calendars families (see ../ar.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'الشهر السابق',
  nextMonth: 'الشهر التالي',
  previousYear: 'السنة السابقة',
  nextYear: 'السنة التالية',
  previousDecade: 'العقد السابق',
  nextDecade: 'العقد التالي',
  today: 'اليوم',
  quarterLabel: 'الربع {quarter}',
  weekNumber: 'أسبوع',
  weekNumberHeader: 'الأسبوع',
  weekNumberLabel: 'الأسبوع {week}',
  rangeStartSelected: 'تم تحديد تاريخ البدء: {date}',
  rangeEndSelected: 'تم تحديد تاريخ الانتهاء: {date}',
  selectedRange: {
    zero: 'من {start} إلى {end}، {count} يوم',
    one: 'من {start} إلى {end}، يوم واحد ({count})',
    two: 'من {start} إلى {end}، يومان ({count})',
    few: 'من {start} إلى {end}، {count} أيام',
    many: 'من {start} إلى {end}، {count} يومًا',
    other: 'من {start} إلى {end}، {count} يوم',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'سنة',
  quarterPlaceholder: '–',
  monthPlaceholder: 'شهر',
  weekPlaceholder: '––',
  dayPlaceholder: 'يوم',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ص',
  yearLabel: 'السنة',
  quarterLabel: 'ربع السنة',
  monthLabel: 'الشهر',
  weekLabel: 'الأسبوع',
  dayLabel: 'اليوم',
  hourLabel: 'الساعة',
  minuteLabel: 'الدقيقة',
  secondLabel: 'الثانية',
  dayPeriodLabel: 'ص/م',
  empty: 'فارغ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'اختيار التاريخ',
  chooseDateTime: 'اختيار التاريخ والوقت',
  clear: 'مسح',
  close: 'إغلاق',
  time: 'الوقت',
  timeList: 'الأوقات',
  rangeUnderflow: 'يُرجى اختيار {min} أو تاريخ لاحق.',
  rangeOverflow: 'يُرجى اختيار {max} أو تاريخ سابق.',
  unavailable: 'هذا التاريخ غير متاح.',
  now: 'الآن',
  apply: 'تطبيق',
  cancel: 'إلغاء',
  presets: 'نطاقات جاهزة',
  removeDate: 'إزالة {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'اختيار نطاق التواريخ',
  startDate: 'تاريخ البدء',
  endDate: 'تاريخ الانتهاء',
  startTime: 'وقت البدء',
  endTime: 'وقت الانتهاء',
  presets: 'نطاقات جاهزة',
  apply: 'تطبيق',
  cancel: 'إلغاء',
  clear: 'مسح',
  selectedDays: {
    zero: '{count} يوم',
    one: 'يوم واحد ({count})',
    two: 'يومان ({count})',
    few: '{count} أيام',
    many: '{count} يومًا',
    other: '{count} يوم',
  },
  noRange: 'لم يتم تحديد نطاق',
  rangeUnderflow: 'يُرجى اختيار {min} أو تاريخ لاحق.',
  rangeOverflow: 'يُرجى اختيار {max} أو تاريخ سابق.',
  tooShort: 'الحد الأدنى لعدد الأيام: {min}.',
  tooLong: 'الحد الأقصى لعدد الأيام: {max}.',
  reversed: 'تاريخ الانتهاء يسبق تاريخ البدء.',
  unavailable: 'يتضمن النطاق تاريخًا غير متاح.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'اختيار الوقت',
  clear: 'مسح',
  timeList: 'الأوقات',
  rangeUnderflow: 'يُرجى اختيار {min} أو وقت لاحق.',
  rangeOverflow: 'يُرجى اختيار {max} أو وقت سابق.',
  unavailable: 'هذا الوقت غير متاح.',
  now: 'الآن',
  apply: 'تطبيق',
  cancel: 'إلغاء',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'اختيار الوقت',
  startTime: 'وقت البدء',
  endTime: 'وقت الانتهاء',
  apply: 'تطبيق',
  cancel: 'إلغاء',
  clear: 'مسح',
  now: 'الآن',
  presets: 'نطاقات جاهزة',
  rangeUnderflow: 'يُرجى اختيار {min} أو وقت لاحق.',
  rangeOverflow: 'يُرجى اختيار {max} أو وقت سابق.',
  unavailable: 'هذا الوقت غير متاح.',
});
