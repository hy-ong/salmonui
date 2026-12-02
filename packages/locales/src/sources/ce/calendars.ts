// Chechen text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

// Nouns stay singular after a number, so the plural forms only differ in the wording.
export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Хьалхара бутт',
  nextMonth: 'РогӀера бутт',
  previousYear: 'Хьалхара шо',
  nextYear: 'РогӀера шо',
  previousDecade: 'Хьалхара итт шо',
  nextDecade: 'РогӀера итт шо',
  today: 'Тахана',
  weekNumber: 'КӀ.',
  weekNumberHeader: 'КӀира',
  weekNumberLabel: 'КӀира {week}',
  rangeStartSelected: 'Юьхьанца терахь харжина: {date}',
  selectedRange: { one: '{start} – {end}, {count} де', other: '{start} – {end}, {count} де' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'шшшш',
  monthPlaceholder: 'бб',
  dayPlaceholder: 'дд',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'шо',
  monthLabel: 'бутт',
  dayLabel: 'де',
  hourLabel: 'сахьт',
  minuteLabel: 'минот',
  secondLabel: 'секунд',
  dayPeriodLabel: 'AM/PM',
  empty: 'Деса',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Терахь харжа',
  chooseDateTime: 'Терахь а, хан а харжа',
  clear: 'ЦӀанде',
  close: 'ДӀакъовла',
  time: 'Хан',
  timeList: 'Хенаш',
  rangeUnderflow: 'Харжа {min} я цул тӀаьхьа.',
  rangeOverflow: 'Харжа {max} я цул хьалха.',
  unavailable: 'ХӀара терахь харжа йиш яц.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Терахьийн юкъ харжа',
  startDate: 'Юьхьанца терахь',
  endDate: 'Чаккхенан терахь',
  presets: 'Кечйина юкъаметтигаш',
  apply: 'Лело',
  cancel: 'Юхадаккха',
  clear: 'ЦӀанде',
  selectedDays: { one: '{count} де', other: '{count} де' },
  noRange: 'Юкъ харжина яц',
  rangeUnderflow: 'Харжа {min} я цул тӀаьхьа.',
  rangeOverflow: 'Харжа {max} я цул хьалха.',
  tooShort: { one: 'Лаххара а {min} де харжа.', other: 'Лаххара а {min} де харжа.' },
  tooLong: { one: 'Уггаре а дукха {max} де харжа.', other: 'Уггаре а дукха {max} де харжа.' },
  reversed: 'Чаккхенан терахь юьхьанцачул хьалха ду.',
  unavailable: 'Юкъана харжа йиш йоцу терахь чудогӀу.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Хан харжа',
  clear: 'ЦӀанде',
  timeList: 'Хенаш',
  rangeUnderflow: 'Харжа {min} я цул тӀаьхьа.',
  rangeOverflow: 'Харжа {max} я цул хьалха.',
  unavailable: 'ХӀара хан харжа йиш яц.',
});
