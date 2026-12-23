// Belarusian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Папярэдні месяц',
  nextMonth: 'Наступны месяц',
  previousYear: 'Папярэдні год',
  nextYear: 'Наступны год',
  previousDecade: 'Папярэдняе дзесяцігоддзе',
  nextDecade: 'Наступнае дзесяцігоддзе',
  today: 'Сёння',
  quarterLabel: '{quarter} кв.',
  weekNumber: 'Тыд.',
  weekNumberHeader: 'Тыдзень',
  weekNumberLabel: 'Тыдзень {week}',
  rangeStartSelected: 'Выбрана дата пачатку: {date}',
  rangeEndSelected: 'Выбрана дата заканчэння: {date}',
  selectedRange: {
    one: '{start} – {end}, {count} дзень',
    few: '{start} – {end}, {count} дні',
    many: '{start} – {end}, {count} дзён',
    other: '{start} – {end}, {count} дня',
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
  // The day periods `Intl` writes in Belarusian.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'год',
  quarterLabel: 'квартал',
  monthLabel: 'месяц',
  weekLabel: 'тыдзень',
  dayLabel: 'дзень',
  hourLabel: 'гадзіна',
  minuteLabel: 'хвіліна',
  secondLabel: 'секунда',
  dayPeriodLabel: 'AM/PM',
  empty: 'Не запоўнена',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Выбраць дату',
  chooseDateTime: 'Выбраць дату і час',
  clear: 'Ачысціць',
  close: 'Закрыць',
  time: 'Час',
  timeList: 'Спіс часу',
  rangeUnderflow: 'Выберыце: {min} або пазней.',
  rangeOverflow: 'Выберыце: {max} або раней.',
  unavailable: 'Гэта дата недаступная.',
  now: 'Цяпер',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  presets: 'Гатовыя дыяпазоны',
  removeDate: 'Выдаліць: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Выбраць дыяпазон дат',
  startDate: 'Дата пачатку',
  endDate: 'Дата заканчэння',
  startTime: 'Час пачатку',
  endTime: 'Час заканчэння',
  presets: 'Гатовыя дыяпазоны',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  clear: 'Ачысціць',
  selectedDays: { one: '{count} дзень', few: '{count} дні', many: '{count} дзён', other: '{count} дня' },
  noRange: 'Дыяпазон не выбраны',
  rangeUnderflow: 'Выберыце: {min} або пазней.',
  rangeOverflow: 'Выберыце: {max} або раней.',
  tooShort: {
    one: 'Выберыце не менш за {min} дзень.',
    few: 'Выберыце не менш за {min} дні.',
    many: 'Выберыце не менш за {min} дзён.',
    other: 'Выберыце не менш за {min} дня.',
  },
  tooLong: {
    one: 'Выберыце не больш за {max} дзень.',
    few: 'Выберыце не больш за {max} дні.',
    many: 'Выберыце не больш за {max} дзён.',
    other: 'Выберыце не больш за {max} дня.',
  },
  reversed: 'Дата заканчэння раней за дату пачатку.',
  unavailable: 'У дыяпазоне ёсць недаступная дата.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Выбраць час',
  clear: 'Ачысціць',
  timeList: 'Спіс часу',
  rangeUnderflow: 'Выберыце: {min} або пазней.',
  rangeOverflow: 'Выберыце: {max} або раней.',
  unavailable: 'Гэты час недаступны.',
  now: 'Цяпер',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Выбраць час',
  startTime: 'Час пачатку',
  endTime: 'Час заканчэння',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  clear: 'Ачысціць',
  now: 'Цяпер',
  presets: 'Гатовыя дыяпазоны',
  rangeUnderflow: 'Выберыце: {min} або пазней.',
  rangeOverflow: 'Выберыце: {max} або раней.',
  unavailable: 'Гэты час недаступны.',
});
