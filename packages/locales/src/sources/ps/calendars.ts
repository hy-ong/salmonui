// Pashto text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'مخکینۍ میاشت',
  nextMonth: 'بله میاشت',
  previousYear: 'مخکینی کال',
  nextYear: 'بل کال',
  previousDecade: 'مخکینۍ لسیزه',
  nextDecade: 'بله لسیزه',
  today: 'نن',
  quarterLabel: 'ربع {quarter}',
  weekNumber: 'اونۍ',
  weekNumberHeader: 'اونۍ',
  weekNumberLabel: 'اونۍ {week}',
  rangeStartSelected: 'د پیل نېټه وټاکل شوه: {date}',
  rangeEndSelected: 'د پای نېټه وټاکل شوه: {date}',
  selectedRange: { one: 'له {start} تر {end}، {count} ورځ', other: 'له {start} تر {end}، {count} ورځې' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'کککک',
  quarterPlaceholder: '–',
  monthPlaceholder: 'مم',
  weekPlaceholder: '––',
  dayPlaceholder: 'وو',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // The day periods as Intl writes them.
  dayPeriodPlaceholder: 'غ.م.',
  yearLabel: 'کال',
  quarterLabel: 'څلورمه برخه',
  monthLabel: 'میاشت',
  weekLabel: 'اونۍ',
  dayLabel: 'ورځ',
  hourLabel: 'ساعت',
  minuteLabel: 'دقیقه',
  secondLabel: 'ثانیه',
  dayPeriodLabel: 'غ.م./غ.و.',
  empty: 'تش',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'نېټه ټاکل',
  chooseDateTime: 'نېټه او وخت ټاکل',
  clear: 'پاکول',
  close: 'بندول',
  time: 'وخت',
  timeList: 'وختونه',
  rangeUnderflow: '{min} یا وروسته وټاکئ.',
  rangeOverflow: '{max} یا مخکې وټاکئ.',
  unavailable: 'دا نېټه د ټاکلو وړ نه ده.',
  now: 'اوس',
  apply: 'پلي کول',
  cancel: 'لغوه کول',
  presets: 'چمتو مودې',
  removeDate: 'لرې کول: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'د نېټو موده ټاکل',
  startDate: 'د پیل نېټه',
  endDate: 'د پای نېټه',
  startTime: 'د پیل وخت',
  endTime: 'د پای وخت',
  presets: 'چمتو مودې',
  apply: 'پلي کول',
  cancel: 'لغوه کول',
  clear: 'پاکول',
  selectedDays: { one: '{count} ورځ', other: '{count} ورځې' },
  noRange: 'هېڅ موده نه ده ټاکل شوې',
  rangeUnderflow: '{min} یا وروسته وټاکئ.',
  rangeOverflow: '{max} یا مخکې وټاکئ.',
  tooShort: { one: 'لږ تر لږه {min} ورځ وټاکئ.', other: 'لږ تر لږه {min} ورځې وټاکئ.' },
  tooLong: { one: 'ډېر تر ډېره {max} ورځ وټاکئ.', other: 'ډېر تر ډېره {max} ورځې وټاکئ.' },
  reversed: 'د پای نېټه د پیل له نېټې مخکې ده.',
  unavailable: 'په دې موده کې داسې نېټه شته چې د ټاکلو وړ نه ده.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'وخت ټاکل',
  clear: 'پاکول',
  timeList: 'وختونه',
  rangeUnderflow: '{min} یا وروسته وټاکئ.',
  rangeOverflow: '{max} یا مخکې وټاکئ.',
  unavailable: 'دا وخت د ټاکلو وړ نه دی.',
  now: 'اوس',
  apply: 'پلي کول',
  cancel: 'لغوه کول',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'وخت ټاکل',
  startTime: 'د پیل وخت',
  endTime: 'د پای وخت',
  apply: 'پلي کول',
  cancel: 'لغوه کول',
  clear: 'پاکول',
  now: 'اوس',
  presets: 'چمتو مودې',
  rangeUnderflow: '{min} یا وروسته وټاکئ.',
  rangeOverflow: '{max} یا مخکې وټاکئ.',
  unavailable: 'دا وخت د ټاکلو وړ نه دی.',
});
