// Sakha (Yakut) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Иннинээҕи ый',
  nextMonth: 'Аныгыскы ый',
  previousYear: 'Иннинээҕи сыл',
  nextYear: 'Аныгыскы сыл',
  previousDecade: 'Иннинээҕи уон сыл',
  nextDecade: 'Аныгыскы уон сыл',
  today: 'Бүгүн',
  weekNumber: 'Нэд.',
  weekNumberHeader: 'Нэдиэлэ',
  weekNumberLabel: 'Нэдиэлэ {week}',
  rangeStartSelected: 'Саҕаланар күнүнэн талылынна: {date}',
  selectedRange: '{start} – {end}, күн ахсаана: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'сссс',
  monthPlaceholder: 'ыы',
  dayPlaceholder: 'кк',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ЭИ',
  yearLabel: 'сыл',
  monthLabel: 'ый',
  dayLabel: 'күн',
  hourLabel: 'чаас',
  minuteLabel: 'мүнүүтэ',
  secondLabel: 'сөкүүндэ',
  dayPeriodLabel: 'ЭИ/ЭК',
  empty: 'Кураанах',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Күнү талыы',
  chooseDateTime: 'Күнү уонна кэми талыы',
  clear: 'Ыраастааһын',
  close: 'Сабыы',
  time: 'Кэм',
  timeList: 'Кэмнэр',
  rangeUnderflow: 'Бу күнтэн саҕалаан талыҥ: {min}.',
  rangeOverflow: 'Бу күнгэ диэри талыҥ: {max}.',
  unavailable: 'Бу күн талыллыбат.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Күннэр кэрчиктэрин талыы',
  startDate: 'Саҕаланар күнэ',
  endDate: 'Бүтэр күнэ',
  presets: 'Бэлэм барыллар',
  apply: 'Туһаныы',
  cancel: 'Көтүрүү',
  clear: 'Ыраастааһын',
  selectedDays: 'Күн ахсаана: {count}',
  noRange: 'Кэрчик талыллыбатах',
  rangeUnderflow: 'Бу күнтэн саҕалаан талыҥ: {min}.',
  rangeOverflow: 'Бу күнгэ диэри талыҥ: {max}.',
  tooShort: 'Саатар {min} күнү талыҥ.',
  tooLong: '{max} күнтэн элбэҕи талымаҥ.',
  reversed: 'Бүтэр күнэ саҕаланар күнүттэн эрдэ турар.',
  unavailable: 'Кэрчиккэ талыллыбат күн баар.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Кэми талыы',
  clear: 'Ыраастааһын',
  timeList: 'Кэмнэр',
  rangeUnderflow: 'Бу кэмтэн саҕалаан талыҥ: {min}.',
  rangeOverflow: 'Бу кэмҥэ диэри талыҥ: {max}.',
  unavailable: 'Бу кэм талыллыбат.',
});
