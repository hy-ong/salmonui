// Kyrgyz text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Мурунку ай',
  nextMonth: 'Кийинки ай',
  previousYear: 'Мурунку жыл',
  nextYear: 'Кийинки жыл',
  previousDecade: 'Мурунку он жылдык',
  nextDecade: 'Кийинки он жылдык',
  today: 'Бүгүн',
  quarterLabel: 'Чейрек {quarter}',
  weekNumber: 'Апт',
  weekNumberHeader: 'Апта',
  weekNumberLabel: 'Апта {week}',
  rangeStartSelected: 'Башталган күнү тандалды: {date}',
  rangeEndSelected: 'Аяктаган күнү тандалды: {date}',
  selectedRange: '{start} – {end}, {count} күн',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'жжжж',
  quarterPlaceholder: '–',
  monthPlaceholder: 'аа',
  weekPlaceholder: '––',
  dayPlaceholder: 'кк',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'тң',
  yearLabel: 'жыл',
  quarterLabel: 'чейрек',
  monthLabel: 'ай',
  weekLabel: 'апта',
  dayLabel: 'күн',
  hourLabel: 'саат',
  minuteLabel: 'мүнөт',
  secondLabel: 'секунд',
  dayPeriodLabel: 'тң/тк',
  empty: 'Бош',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Күндү тандоо',
  chooseDateTime: 'Күндү жана убакытты тандоо',
  clear: 'Тазалоо',
  close: 'Жабуу',
  time: 'Убакыт',
  timeList: 'Убакыттардын тизмеси',
  rangeUnderflow: '{min} же андан кийинкисин тандаңыз.',
  rangeOverflow: '{max} же андан мурункусун тандаңыз.',
  unavailable: 'Бул күн жеткиликсиз.',
  now: 'Азыр',
  apply: 'Колдонуу',
  cancel: 'Жокко чыгаруу',
  presets: 'Даяр варианттар',
  removeDate: 'Алып салуу: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Күндөрдүн аралыгын тандоо',
  startDate: 'Башталган күнү',
  endDate: 'Аяктаган күнү',
  startTime: 'Башталган убактысы',
  endTime: 'Аяктаган убактысы',
  presets: 'Даяр аралыктар',
  apply: 'Колдонуу',
  cancel: 'Жокко чыгаруу',
  clear: 'Тазалоо',
  selectedDays: '{count} күн',
  noRange: 'Аралык тандалган жок',
  rangeUnderflow: '{min} же андан кийинкисин тандаңыз.',
  rangeOverflow: '{max} же андан мурункусун тандаңыз.',
  tooShort: 'Кеминде {min} күн тандаңыз.',
  tooLong: 'Эң көп дегенде {max} күн тандаңыз.',
  reversed: 'Аяктаган күнү башталган күнүнөн мурун турат.',
  unavailable: 'Аралыкта жеткиликсиз күн бар.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Убакытты тандоо',
  clear: 'Тазалоо',
  timeList: 'Убакыттардын тизмеси',
  rangeUnderflow: '{min} же андан кийинкисин тандаңыз.',
  rangeOverflow: '{max} же андан мурункусун тандаңыз.',
  unavailable: 'Бул убакыт жеткиликсиз.',
  now: 'Азыр',
  apply: 'Колдонуу',
  cancel: 'Жокко чыгаруу',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Убакытты тандоо',
  startTime: 'Башталган убактысы',
  endTime: 'Аяктаган убактысы',
  apply: 'Колдонуу',
  cancel: 'Жокко чыгаруу',
  clear: 'Тазалоо',
  now: 'Азыр',
  presets: 'Даяр аралыктар',
  rangeUnderflow: '{min} же андан кийинкисин тандаңыз.',
  rangeOverflow: '{max} же андан мурункусун тандаңыз.',
  unavailable: 'Бул убакыт жеткиликсиз.',
});
