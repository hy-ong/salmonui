// Tajik (Cyrillic) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Моҳи гузашта',
  nextMonth: 'Моҳи оянда',
  previousYear: 'Соли гузашта',
  nextYear: 'Соли оянда',
  previousDecade: 'Даҳсолаи гузашта',
  nextDecade: 'Даҳсолаи оянда',
  today: 'Имрӯз',
  weekNumber: 'Ҳф',
  weekNumberHeader: 'Ҳафта',
  weekNumberLabel: 'Ҳафтаи {week}',
  rangeStartSelected: 'Санаи оғоз интихоб шуд: {date}',
  selectedRange: '{start} – {end}, {count} рӯз',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'сссс',
  monthPlaceholder: 'мм',
  dayPlaceholder: 'рр',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // Intl writes the Tajik day periods as AM and PM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'сол',
  monthLabel: 'моҳ',
  dayLabel: 'рӯз',
  hourLabel: 'соат',
  minuteLabel: 'дақиқа',
  secondLabel: 'сония',
  dayPeriodLabel: 'AM/PM',
  empty: 'Холӣ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Интихоби сана',
  chooseDateTime: 'Интихоби сана ва вақт',
  clear: 'Тоза кардан',
  close: 'Пӯшидан',
  time: 'Вақт',
  timeList: 'Рӯйхати вақт',
  rangeUnderflow: 'Санаи {min} ё дертар аз онро интихоб кунед.',
  rangeOverflow: 'Санаи {max} ё пештар аз онро интихоб кунед.',
  unavailable: 'Ин сана дастрас нест.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Интихоби фосилаи сана',
  startDate: 'Санаи оғоз',
  endDate: 'Санаи анҷом',
  presets: 'Фосилаҳои тайёр',
  apply: 'Татбиқ кардан',
  cancel: 'Бекор кардан',
  clear: 'Тоза кардан',
  selectedDays: '{count} рӯз',
  noRange: 'Фосила интихоб нашудааст',
  rangeUnderflow: 'Санаи {min} ё дертар аз онро интихоб кунед.',
  rangeOverflow: 'Санаи {max} ё пештар аз онро интихоб кунед.',
  tooShort: 'Ҳадди ақал {min} рӯз интихоб кунед.',
  tooLong: 'Ҳадди аксар {max} рӯз интихоб кунед.',
  reversed: 'Санаи анҷом пеш аз санаи оғоз аст.',
  unavailable: 'Фосила санаи дастнорасро дар бар мегирад.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Интихоби вақт',
  clear: 'Тоза кардан',
  timeList: 'Рӯйхати вақт',
  rangeUnderflow: 'Вақти {min} ё дертар аз онро интихоб кунед.',
  rangeOverflow: 'Вақти {max} ё пештар аз онро интихоб кунед.',
  unavailable: 'Ин вақт дастрас нест.',
});
