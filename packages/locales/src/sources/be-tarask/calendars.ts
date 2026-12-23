// Belarusian (Taraškievica) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Папярэдні месяц',
  nextMonth: 'Наступны месяц',
  previousYear: 'Папярэдні год',
  nextYear: 'Наступны год',
  previousDecade: 'Папярэдняе дзесяцігодзьдзе',
  nextDecade: 'Наступнае дзесяцігодзьдзе',
  today: 'Сёньня',
  quarterLabel: '{quarter} кв.',
  weekNumber: 'Тыд.',
  weekNumberHeader: 'Тыдзень',
  weekNumberLabel: 'Тыдзень {week}',
  rangeStartSelected: 'Абраная дата пачатку: {date}',
  rangeEndSelected: 'Абраная дата заканчэньня: {date}',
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
  secondLabel: 'сэкунда',
  dayPeriodLabel: 'AM/PM',
  empty: 'Не запоўнена',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Абраць дату',
  chooseDateTime: 'Абраць дату і час',
  clear: 'Ачысьціць',
  close: 'Закрыць',
  time: 'Час',
  timeList: 'Сьпіс часу',
  rangeUnderflow: 'Абярыце: {min} ці пазьней.',
  rangeOverflow: 'Абярыце: {max} ці раней.',
  unavailable: 'Гэтая дата недаступная.',
  now: 'Цяпер',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  presets: 'Гатовыя дыяпазоны',
  removeDate: 'Выдаліць: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Абраць дыяпазон датаў',
  startDate: 'Дата пачатку',
  endDate: 'Дата заканчэньня',
  startTime: 'Час пачатку',
  endTime: 'Час заканчэньня',
  presets: 'Гатовыя дыяпазоны',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  clear: 'Ачысьціць',
  selectedDays: { one: '{count} дзень', few: '{count} дні', many: '{count} дзён', other: '{count} дня' },
  noRange: 'Дыяпазон не абраны',
  rangeUnderflow: 'Абярыце: {min} ці пазьней.',
  rangeOverflow: 'Абярыце: {max} ці раней.',
  tooShort: {
    one: 'Абярыце ня менш за {min} дзень.',
    few: 'Абярыце ня менш за {min} дні.',
    many: 'Абярыце ня менш за {min} дзён.',
    other: 'Абярыце ня менш за {min} дня.',
  },
  tooLong: {
    one: 'Абярыце ня больш за {max} дзень.',
    few: 'Абярыце ня больш за {max} дні.',
    many: 'Абярыце ня больш за {max} дзён.',
    other: 'Абярыце ня больш за {max} дня.',
  },
  reversed: 'Дата заканчэньня раней за дату пачатку.',
  unavailable: 'У дыяпазоне ёсьць недаступная дата.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Абраць час',
  clear: 'Ачысьціць',
  timeList: 'Сьпіс часу',
  rangeUnderflow: 'Абярыце: {min} ці пазьней.',
  rangeOverflow: 'Абярыце: {max} ці раней.',
  unavailable: 'Гэты час недаступны.',
  now: 'Цяпер',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Абраць час',
  startTime: 'Час пачатку',
  endTime: 'Час заканчэньня',
  apply: 'Ужыць',
  cancel: 'Скасаваць',
  clear: 'Ачысьціць',
  now: 'Цяпер',
  presets: 'Гатовыя дыяпазоны',
  rangeUnderflow: 'Абярыце: {min} ці пазьней.',
  rangeOverflow: 'Абярыце: {max} ці раней.',
  unavailable: 'Гэты час недаступны.',
});
