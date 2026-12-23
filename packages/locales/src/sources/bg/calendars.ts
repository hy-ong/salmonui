// Bulgarian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Предишен месец',
  nextMonth: 'Следващ месец',
  previousYear: 'Предишна година',
  nextYear: 'Следваща година',
  previousDecade: 'Предишно десетилетие',
  nextDecade: 'Следващо десетилетие',
  today: 'Днес',
  quarterLabel: '{quarter}. трим.',
  weekNumber: 'Сед.',
  weekNumberHeader: 'Седмица',
  weekNumberLabel: 'Седмица {week}',
  rangeStartSelected: 'Избрана начална дата: {date}',
  rangeEndSelected: 'Избрана крайна дата: {date}',
  selectedRange: { one: 'От {start} до {end}, {count} ден', other: 'От {start} до {end}, {count} дни' },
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
  dayPeriodPlaceholder: 'пр.об.',
  yearLabel: 'година',
  quarterLabel: 'тримесечие',
  monthLabel: 'месец',
  weekLabel: 'седмица',
  dayLabel: 'ден',
  hourLabel: 'час',
  minuteLabel: 'минута',
  secondLabel: 'секунда',
  dayPeriodLabel: 'пр.об./сл.об.',
  empty: 'Празно',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Избор на дата',
  chooseDateTime: 'Избор на дата и час',
  clear: 'Изчистване',
  close: 'Затваряне',
  time: 'Час',
  timeList: 'Списък с часове',
  rangeUnderflow: 'Изберете {min} или по-късна дата.',
  rangeOverflow: 'Изберете {max} или по-ранна дата.',
  unavailable: 'Тази дата не е налична.',
  now: 'Сега',
  apply: 'Прилагане',
  cancel: 'Отказ',
  presets: 'Готови периоди',
  removeDate: 'Премахване на {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Избор на период',
  startDate: 'Начална дата',
  endDate: 'Крайна дата',
  startTime: 'Начален час',
  endTime: 'Краен час',
  presets: 'Готови периоди',
  apply: 'Прилагане',
  cancel: 'Отказ',
  clear: 'Изчистване',
  selectedDays: { one: '{count} ден', other: '{count} дни' },
  noRange: 'Няма избран период',
  rangeUnderflow: 'Изберете {min} или по-късна дата.',
  rangeOverflow: 'Изберете {max} или по-ранна дата.',
  tooShort: { one: 'Изберете поне {min} ден.', other: 'Изберете поне {min} дни.' },
  tooLong: { one: 'Изберете най-много {max} ден.', other: 'Изберете най-много {max} дни.' },
  reversed: 'Крайната дата е преди началната.',
  unavailable: 'Периодът включва дата, която не е налична.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Избор на час',
  clear: 'Изчистване',
  timeList: 'Списък с часове',
  rangeUnderflow: 'Изберете {min} или по-късен час.',
  rangeOverflow: 'Изберете {max} или по-ранен час.',
  unavailable: 'Този час не е наличен.',
  now: 'Сега',
  apply: 'Прилагане',
  cancel: 'Отказ',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Избор на час',
  startTime: 'Начален час',
  endTime: 'Краен час',
  apply: 'Прилагане',
  cancel: 'Отказ',
  clear: 'Изчистване',
  now: 'Сега',
  presets: 'Готови периоди',
  rangeUnderflow: 'Изберете {min} или по-късен час.',
  rangeOverflow: 'Изберете {max} или по-ранен час.',
  unavailable: 'Този час не е наличен.',
});
