// Serbian (Cyrillic, Ekavian) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Претходни месец',
  nextMonth: 'Следећи месец',
  previousYear: 'Претходна година',
  nextYear: 'Следећа година',
  previousDecade: 'Претходна деценија',
  nextDecade: 'Следећа деценија',
  today: 'Данас',
  quarterLabel: 'К{quarter}',
  weekNumber: 'Нед.',
  weekNumberHeader: 'Недеља',
  // "недеља" is both "week" and "Sunday"; the ordinal makes it the week.
  weekNumberLabel: '{week}. недеља',
  rangeStartSelected: 'Изабран је почетни датум: {date}',
  rangeEndSelected: 'Изабран је крајњи датум: {date}',
  selectedRange: {
    one: '{start} – {end}, {count} дан',
    few: '{start} – {end}, {count} дана',
    other: '{start} – {end}, {count} дана',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'гггг',
  quarterPlaceholder: '–',
  monthPlaceholder: 'мм',
  weekPlaceholder: '––',
  dayPlaceholder: 'дд',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'година',
  quarterLabel: 'квартал',
  monthLabel: 'месец',
  weekLabel: 'недеља',
  dayLabel: 'дан',
  hourLabel: 'сат',
  minuteLabel: 'минут',
  secondLabel: 'секунда',
  dayPeriodLabel: 'пре подне / по подне',
  empty: 'Празно',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Изабери датум',
  chooseDateTime: 'Изабери датум и време',
  clear: 'Обриши',
  close: 'Затвори',
  time: 'Време',
  timeList: 'Списак времена',
  rangeUnderflow: 'Изаберите {min} или касније.',
  rangeOverflow: 'Изаберите {max} или раније.',
  unavailable: 'Овај датум није доступан.',
  now: 'Сада',
  apply: 'Примени',
  cancel: 'Откажи',
  presets: 'Понуђени периоди',
  removeDate: 'Уклони: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Изабери период',
  startDate: 'Почетни датум',
  endDate: 'Крајњи датум',
  startTime: 'Почетно време',
  endTime: 'Крајње време',
  presets: 'Понуђени периоди',
  apply: 'Примени',
  cancel: 'Откажи',
  clear: 'Обриши',
  selectedDays: { one: '{count} дан', few: '{count} дана', other: '{count} дана' },
  noRange: 'Период није изабран',
  rangeUnderflow: 'Изаберите {min} или касније.',
  rangeOverflow: 'Изаберите {max} или раније.',
  tooShort: {
    one: 'Изаберите најмање {min} дан.',
    few: 'Изаберите најмање {min} дана.',
    other: 'Изаберите најмање {min} дана.',
  },
  tooLong: {
    one: 'Изаберите највише {max} дан.',
    few: 'Изаберите највише {max} дана.',
    other: 'Изаберите највише {max} дана.',
  },
  reversed: 'Крајњи датум је пре почетног.',
  unavailable: 'Период садржи датум који није доступан.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Изабери време',
  clear: 'Обриши',
  timeList: 'Списак времена',
  rangeUnderflow: 'Изаберите {min} или касније.',
  rangeOverflow: 'Изаберите {max} или раније.',
  unavailable: 'Ово време није доступно.',
  now: 'Сада',
  apply: 'Примени',
  cancel: 'Откажи',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Изабери време',
  startTime: 'Почетно време',
  endTime: 'Крајње време',
  apply: 'Примени',
  cancel: 'Откажи',
  clear: 'Обриши',
  now: 'Сада',
  presets: 'Понуђени периоди',
  rangeUnderflow: 'Изаберите {min} или касније.',
  rangeOverflow: 'Изаберите {max} или раније.',
  unavailable: 'Ово време није доступно.',
});
