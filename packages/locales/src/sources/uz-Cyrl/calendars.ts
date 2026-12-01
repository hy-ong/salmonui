// Uzbek (Cyrillic) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Олдинги ой',
  nextMonth: 'Кейинги ой',
  previousYear: 'Олдинги йил',
  nextYear: 'Кейинги йил',
  previousDecade: 'Олдинги ўн йиллик',
  nextDecade: 'Кейинги ўн йиллик',
  today: 'Бугун',
  weekNumber: 'Ҳафта',
  weekNumberHeader: 'Ҳафта рақами',
  weekNumberLabel: 'Ҳафта {week}',
  rangeStartSelected: 'Бошланиш санаси танланди: {date}',
  selectedRange: '{start} – {end}, {count} кун',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  // йил, ой, кун.
  yearPlaceholder: 'йййй',
  monthPlaceholder: 'оо',
  dayPlaceholder: 'кк',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // тушдан олдин / тушдан кейин.
  dayPeriodPlaceholder: 'ТО',
  yearLabel: 'йил',
  monthLabel: 'ой',
  dayLabel: 'кун',
  hourLabel: 'соат',
  minuteLabel: 'дақиқа',
  secondLabel: 'сония',
  dayPeriodLabel: 'ТО/ТК',
  empty: 'Бўш',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Санани танланг',
  chooseDateTime: 'Сана ва вақтни танланг',
  clear: 'Тозалаш',
  close: 'Ёпиш',
  time: 'Вақт',
  timeList: 'Вақтлар',
  rangeUnderflow: 'Энг эрта сана: {min}.',
  rangeOverflow: 'Энг кеч сана: {max}.',
  unavailable: 'Бу сана мавжуд эмас.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Саналар оралиғини танланг',
  startDate: 'Бошланиш санаси',
  endDate: 'Тугаш санаси',
  presets: 'Тайёр оралиқлар',
  apply: 'Қўллаш',
  cancel: 'Бекор қилиш',
  clear: 'Тозалаш',
  selectedDays: '{count} кун',
  noRange: 'Оралиқ танланмаган',
  rangeUnderflow: 'Энг эрта сана: {min}.',
  rangeOverflow: 'Энг кеч сана: {max}.',
  tooShort: 'Камида {min} кун танланг.',
  tooLong: 'Кўпи билан {max} кун танланг.',
  reversed: 'Тугаш санаси бошланиш санасидан олдин.',
  unavailable: 'Оралиқда мавжуд бўлмаган сана бор.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Вақтни танланг',
  clear: 'Тозалаш',
  timeList: 'Вақтлар',
  rangeUnderflow: 'Энг эрта вақт: {min}.',
  rangeOverflow: 'Энг кеч вақт: {max}.',
  unavailable: 'Бу вақт мавжуд эмас.',
});
