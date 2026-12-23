// he text of the @salmonui/calendars families (see ../he.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'החודש הקודם',
  nextMonth: 'החודש הבא',
  previousYear: 'השנה הקודמת',
  nextYear: 'השנה הבאה',
  previousDecade: 'העשור הקודם',
  nextDecade: 'העשור הבא',
  today: 'היום',
  quarterLabel: 'רבעון {quarter}',
  weekNumber: 'שב׳',
  weekNumberHeader: 'שבוע',
  weekNumberLabel: 'שבוע {week}',
  rangeStartSelected: 'תאריך ההתחלה שנבחר: {date}',
  rangeEndSelected: 'תאריך הסיום שנבחר: {date}',
  selectedRange: {
    one: '{start} עד {end}, יום אחד ({count})',
    two: '{start} עד {end}, יומיים ({count})',
    other: '{start} עד {end}, {count} ימים',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'שנה',
  quarterPlaceholder: '–',
  monthPlaceholder: 'חודש',
  weekPlaceholder: '––',
  dayPlaceholder: 'יום',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // `Intl.DateTimeFormat` writes the Hebrew day period as AM / PM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'שנה',
  quarterLabel: 'רבעון',
  monthLabel: 'חודש',
  weekLabel: 'שבוע',
  dayLabel: 'יום',
  hourLabel: 'שעה',
  minuteLabel: 'דקה',
  secondLabel: 'שנייה',
  dayPeriodLabel: 'AM/PM',
  empty: 'ריק',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'בחירת תאריך',
  chooseDateTime: 'בחירת תאריך ושעה',
  clear: 'ניקוי',
  close: 'סגירה',
  time: 'שעה',
  timeList: 'שעות',
  rangeUnderflow: 'יש לבחור {min} או מועד מאוחר יותר.',
  rangeOverflow: 'יש לבחור {max} או מועד מוקדם יותר.',
  unavailable: 'התאריך הזה אינו זמין.',
  now: 'עכשיו',
  apply: 'החלה',
  cancel: 'ביטול',
  presets: 'אפשרויות מוגדרות מראש',
  removeDate: 'הסרה: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'בחירת טווח תאריכים',
  startDate: 'תאריך התחלה',
  endDate: 'תאריך סיום',
  startTime: 'שעת התחלה',
  endTime: 'שעת סיום',
  presets: 'טווחים מוגדרים מראש',
  apply: 'החלה',
  cancel: 'ביטול',
  clear: 'ניקוי',
  selectedDays: { one: 'יום אחד ({count})', two: 'יומיים ({count})', other: '{count} ימים' },
  noRange: 'לא נבחר טווח',
  rangeUnderflow: 'יש לבחור {min} או מועד מאוחר יותר.',
  rangeOverflow: 'יש לבחור {max} או מועד מוקדם יותר.',
  tooShort: 'מספר הימים המינימלי: {min}.',
  tooLong: 'מספר הימים המקסימלי: {max}.',
  reversed: 'תאריך הסיום קודם לתאריך ההתחלה.',
  unavailable: 'הטווח כולל תאריך שאינו זמין.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'בחירת שעה',
  clear: 'ניקוי',
  timeList: 'שעות',
  rangeUnderflow: 'יש לבחור {min} או שעה מאוחרת יותר.',
  rangeOverflow: 'יש לבחור {max} או שעה מוקדמת יותר.',
  unavailable: 'השעה הזו אינה זמינה.',
  now: 'עכשיו',
  apply: 'החלה',
  cancel: 'ביטול',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'בחירת שעה',
  startTime: 'שעת התחלה',
  endTime: 'שעת סיום',
  apply: 'החלה',
  cancel: 'ביטול',
  clear: 'ניקוי',
  now: 'עכשיו',
  presets: 'טווחים מוגדרים מראש',
  rangeUnderflow: 'יש לבחור {min} או שעה מאוחרת יותר.',
  rangeOverflow: 'יש לבחור {max} או שעה מוקדמת יותר.',
  unavailable: 'השעה הזו אינה זמינה.',
});
