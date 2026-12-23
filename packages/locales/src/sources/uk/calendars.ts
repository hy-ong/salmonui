// uk text of the @salmonui/calendars families (see ../uk.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Попередній місяць',
  nextMonth: 'Наступний місяць',
  previousYear: 'Попередній рік',
  nextYear: 'Наступний рік',
  previousDecade: 'Попереднє десятиліття',
  nextDecade: 'Наступне десятиліття',
  today: 'Сьогодні',
  quarterLabel: '{quarter} кв.',
  weekNumber: 'Тиж.',
  weekNumberHeader: 'Тиждень',
  weekNumberLabel: 'Тиждень {week}',
  rangeStartSelected: 'Вибрано дату початку: {date}',
  rangeEndSelected: 'Вибрано дату завершення: {date}',
  selectedRange: {
    one: 'Початок: {start}, завершення: {end}, {count} день',
    few: 'Початок: {start}, завершення: {end}, {count} дні',
    many: 'Початок: {start}, завершення: {end}, {count} днів',
    other: 'Початок: {start}, завершення: {end}, {count} дня',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'рррр',
  quarterPlaceholder: '–',
  monthPlaceholder: 'мм',
  weekPlaceholder: '––',
  dayPlaceholder: 'дд',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'дп',
  yearLabel: 'рік',
  quarterLabel: 'квартал',
  monthLabel: 'місяць',
  weekLabel: 'тиждень',
  dayLabel: 'день',
  hourLabel: 'години',
  minuteLabel: 'хвилини',
  secondLabel: 'секунди',
  dayPeriodLabel: 'дп/пп',
  empty: 'Не заповнено',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Вибрати дату',
  chooseDateTime: 'Вибрати дату й час',
  clear: 'Очистити',
  close: 'Закрити',
  time: 'Час',
  timeList: 'Варіанти часу',
  rangeUnderflow: 'Найраніша доступна дата: {min}.',
  rangeOverflow: 'Найпізніша доступна дата: {max}.',
  unavailable: 'Ця дата недоступна.',
  now: 'Зараз',
  apply: 'Застосувати',
  cancel: 'Скасувати',
  presets: 'Готові діапазони',
  removeDate: 'Вилучити: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Вибрати діапазон дат',
  startDate: 'Дата початку',
  endDate: 'Дата завершення',
  startTime: 'Час початку',
  endTime: 'Час завершення',
  presets: 'Готові діапазони',
  apply: 'Застосувати',
  cancel: 'Скасувати',
  clear: 'Очистити',
  selectedDays: { one: '{count} день', few: '{count} дні', many: '{count} днів', other: '{count} дня' },
  noRange: 'Діапазон не вибрано',
  rangeUnderflow: 'Найраніша доступна дата: {min}.',
  rangeOverflow: 'Найпізніша доступна дата: {max}.',
  tooShort: 'Мінімальна кількість днів: {min}.',
  tooLong: 'Максимальна кількість днів: {max}.',
  reversed: 'Дата завершення передує даті початку.',
  unavailable: 'Діапазон містить недоступну дату.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Вибрати час',
  clear: 'Очистити',
  timeList: 'Варіанти часу',
  rangeUnderflow: 'Найраніший доступний час: {min}.',
  rangeOverflow: 'Найпізніший доступний час: {max}.',
  unavailable: 'Цей час недоступний.',
  now: 'Зараз',
  apply: 'Застосувати',
  cancel: 'Скасувати',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Вибрати час',
  startTime: 'Час початку',
  endTime: 'Час завершення',
  apply: 'Застосувати',
  cancel: 'Скасувати',
  clear: 'Очистити',
  now: 'Зараз',
  presets: 'Готові діапазони',
  rangeUnderflow: 'Найраніший доступний час: {min}.',
  rangeOverflow: 'Найпізніший доступний час: {max}.',
  unavailable: 'Цей час недоступний.',
});
