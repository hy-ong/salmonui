// ru text of the @salmonui/calendars families (see ../ru.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Предыдущий месяц',
  nextMonth: 'Следующий месяц',
  previousYear: 'Предыдущий год',
  nextYear: 'Следующий год',
  previousDecade: 'Предыдущее десятилетие',
  nextDecade: 'Следующее десятилетие',
  today: 'Сегодня',
  quarterLabel: '{quarter} кв.',
  weekNumber: 'Нед.',
  weekNumberHeader: 'Неделя',
  weekNumberLabel: 'Неделя {week}',
  rangeStartSelected: 'Выбрана дата начала: {date}',
  rangeEndSelected: 'Выбрана дата окончания: {date}',
  selectedRange: {
    one: 'Начало: {start}, окончание: {end}, {count} день',
    few: 'Начало: {start}, окончание: {end}, {count} дня',
    many: 'Начало: {start}, окончание: {end}, {count} дней',
    other: 'Начало: {start}, окончание: {end}, {count} дня',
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
  yearLabel: 'год',
  quarterLabel: 'квартал',
  monthLabel: 'месяц',
  weekLabel: 'неделя',
  dayLabel: 'день',
  hourLabel: 'часы',
  minuteLabel: 'минуты',
  secondLabel: 'секунды',
  dayPeriodLabel: 'AM/PM',
  empty: 'Не заполнено',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Выбрать дату',
  chooseDateTime: 'Выбрать дату и время',
  clear: 'Очистить',
  close: 'Закрыть',
  time: 'Время',
  timeList: 'Варианты времени',
  rangeUnderflow: 'Самая ранняя доступная дата: {min}.',
  rangeOverflow: 'Самая поздняя доступная дата: {max}.',
  unavailable: 'Эта дата недоступна.',
  now: 'Сейчас',
  apply: 'Применить',
  cancel: 'Отмена',
  presets: 'Готовые диапазоны',
  removeDate: 'Удалить: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Выбрать диапазон дат',
  startDate: 'Дата начала',
  endDate: 'Дата окончания',
  startTime: 'Время начала',
  endTime: 'Время окончания',
  presets: 'Готовые диапазоны',
  apply: 'Применить',
  cancel: 'Отмена',
  clear: 'Очистить',
  selectedDays: { one: '{count} день', few: '{count} дня', many: '{count} дней', other: '{count} дня' },
  noRange: 'Диапазон не выбран',
  rangeUnderflow: 'Самая ранняя доступная дата: {min}.',
  rangeOverflow: 'Самая поздняя доступная дата: {max}.',
  tooShort: 'Минимальное количество дней: {min}.',
  tooLong: 'Максимальное количество дней: {max}.',
  reversed: 'Дата окончания раньше даты начала.',
  unavailable: 'В диапазон входит недоступная дата.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Выбрать время',
  clear: 'Очистить',
  timeList: 'Варианты времени',
  rangeUnderflow: 'Самое раннее доступное время: {min}.',
  rangeOverflow: 'Самое позднее доступное время: {max}.',
  unavailable: 'Это время недоступно.',
  now: 'Сейчас',
  apply: 'Применить',
  cancel: 'Отмена',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Выбрать время',
  startTime: 'Время начала',
  endTime: 'Время окончания',
  apply: 'Применить',
  cancel: 'Отмена',
  clear: 'Очистить',
  now: 'Сейчас',
  presets: 'Готовые диапазоны',
  rangeUnderflow: 'Самое раннее доступное время: {min}.',
  rangeOverflow: 'Самое позднее доступное время: {max}.',
  unavailable: 'Это время недоступно.',
});
