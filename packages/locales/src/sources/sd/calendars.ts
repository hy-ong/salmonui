// Sindhi (Arabic script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'پويون مهينو',
  nextMonth: 'اڳيون مهينو',
  previousYear: 'پويون سال',
  nextYear: 'اڳيون سال',
  previousDecade: 'پويون ڏهاڪو',
  nextDecade: 'اڳيون ڏهاڪو',
  today: 'اڄ',
  quarterLabel: 'ٽه ماهي {quarter}',
  weekNumber: 'هفتو',
  weekNumberHeader: 'هفتو',
  weekNumberLabel: 'هفتو {week}',
  rangeStartSelected: 'شروعات جي تاريخ چونڊي وئي: {date}',
  rangeEndSelected: 'پڄاڻي جي تاريخ چونڊي وئي: {date}',
  selectedRange: { one: '{start} کان {end} تائين، {count} ڏينهن', other: '{start} کان {end} تائين، {count} ڏينهن' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'سسسس',
  quarterPlaceholder: '–',
  monthPlaceholder: 'مم',
  weekPlaceholder: '––',
  dayPlaceholder: 'ڏڏ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // The day periods as Intl writes them.
  dayPeriodPlaceholder: 'صبح',
  yearLabel: 'سال',
  quarterLabel: 'ٽه ماهي',
  monthLabel: 'مهينو',
  weekLabel: 'هفتو',
  dayLabel: 'ڏينهن',
  hourLabel: 'ڪلاڪ',
  minuteLabel: 'منٽ',
  secondLabel: 'سيڪنڊ',
  dayPeriodLabel: 'صبح/شام',
  empty: 'خالي',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'تاريخ چونڊيو',
  chooseDateTime: 'تاريخ ۽ وقت چونڊيو',
  clear: 'صاف ڪريو',
  close: 'بند ڪريو',
  time: 'وقت',
  timeList: 'وقتن جي فهرست',
  rangeUnderflow: '{min} يا ان کان پوءِ جو انتخاب ڪريو.',
  rangeOverflow: '{max} يا ان کان اڳ جو انتخاب ڪريو.',
  unavailable: 'هيءَ تاريخ چونڊي نٿي سگهجي.',
  now: 'هاڻي',
  apply: 'لاڳو ڪريو',
  cancel: 'رد ڪريو',
  presets: 'تيار ٿيل اختيار',
  removeDate: 'هٽايو: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'تاريخن جو عرصو چونڊيو',
  startDate: 'شروعات جي تاريخ',
  endDate: 'پڄاڻي جي تاريخ',
  startTime: 'شروعات جو وقت',
  endTime: 'پڄاڻي جو وقت',
  presets: 'تيار ٿيل عرصا',
  apply: 'لاڳو ڪريو',
  cancel: 'رد ڪريو',
  clear: 'صاف ڪريو',
  selectedDays: { one: '{count} ڏينهن', other: '{count} ڏينهن' },
  noRange: 'ڪوبه عرصو چونڊيل ناهي',
  rangeUnderflow: '{min} يا ان کان پوءِ جي تاريخ چونڊيو.',
  rangeOverflow: '{max} يا ان کان اڳ جي تاريخ چونڊيو.',
  tooShort: 'گهٽ ۾ گهٽ {min} ڏينهن چونڊيو.',
  tooLong: 'وڌ ۾ وڌ {max} ڏينهن چونڊيو.',
  reversed: 'پڄاڻي جي تاريخ شروعات جي تاريخ کان اڳ آهي.',
  unavailable: 'هن عرصي ۾ اهڙي تاريخ شامل آهي جيڪا چونڊي نٿي سگهجي.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'وقت چونڊيو',
  clear: 'صاف ڪريو',
  timeList: 'وقتن جي فهرست',
  rangeUnderflow: '{min} يا ان کان پوءِ جو وقت چونڊيو.',
  rangeOverflow: '{max} يا ان کان اڳ جو وقت چونڊيو.',
  unavailable: 'هي وقت چونڊي نٿو سگهجي.',
  now: 'هاڻي',
  apply: 'لاڳو ڪريو',
  cancel: 'رد ڪريو',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'وقت چونڊيو',
  startTime: 'شروعات جو وقت',
  endTime: 'پڄاڻي جو وقت',
  apply: 'لاڳو ڪريو',
  cancel: 'رد ڪريو',
  clear: 'صاف ڪريو',
  now: 'هاڻي',
  presets: 'تيار ٿيل عرصا',
  rangeUnderflow: '{min} يا ان کان پوءِ جو وقت چونڊيو.',
  rangeOverflow: '{max} يا ان کان اڳ جو وقت چونڊيو.',
  unavailable: 'هي وقت چونڊي نٿو سگهجي.',
});
