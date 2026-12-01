// Bosnian (Cyrillic) text of the @salmonui/calendars families. Dates come in the
// nominative, so the sentences do not put a preposition before them.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Претходни мјесец',
  nextMonth: 'Сљедећи мјесец',
  previousYear: 'Претходна година',
  nextYear: 'Сљедећа година',
  previousDecade: 'Претходна деценија',
  nextDecade: 'Сљедећа деценија',
  today: 'Данас',
  weekNumber: 'Сед.',
  weekNumberHeader: 'Седмица',
  weekNumberLabel: 'Седмица {week}',
  rangeStartSelected: 'Одабрани почетни датум: {date}',
  selectedRange: { one: '{start} – {end}, {count} дан', few: '{start} – {end}, {count} дана', other: '{start} – {end}, {count} дана' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'гггг',
  monthPlaceholder: 'мм',
  dayPlaceholder: 'дд',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'п. п.',
  yearLabel: 'година',
  monthLabel: 'мјесец',
  dayLabel: 'дан',
  hourLabel: 'сат',
  minuteLabel: 'минута',
  secondLabel: 'секунда',
  dayPeriodLabel: 'прије подне / поподне',
  empty: 'Празно',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Одабери датум',
  chooseDateTime: 'Одабери датум и вријеме',
  clear: 'Обриши',
  close: 'Затвори',
  time: 'Вријеме',
  timeList: 'Листа времена',
  rangeUnderflow: 'Одаберите {min} или каснији датум.',
  rangeOverflow: 'Одаберите {max} или ранији датум.',
  unavailable: 'Овај датум није доступан.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Одабери распон датума',
  startDate: 'Почетни датум',
  endDate: 'Крајњи датум',
  presets: 'Унапријед дефинисани распони',
  apply: 'Примијени',
  cancel: 'Откажи',
  clear: 'Обриши',
  selectedDays: { one: '{count} дан', few: '{count} дана', other: '{count} дана' },
  noRange: 'Распон није одабран',
  rangeUnderflow: 'Одаберите {min} или каснији датум.',
  rangeOverflow: 'Одаберите {max} или ранији датум.',
  tooShort: { one: 'Одаберите најмање {min} дан.', few: 'Одаберите најмање {min} дана.', other: 'Одаберите најмање {min} дана.' },
  tooLong: { one: 'Одаберите највише {max} дан.', few: 'Одаберите највише {max} дана.', other: 'Одаберите највише {max} дана.' },
  reversed: 'Крајњи датум је прије почетног датума.',
  unavailable: 'Распон садржи датум који није доступан.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Одабери вријеме',
  clear: 'Обриши',
  timeList: 'Листа времена',
  rangeUnderflow: 'Одаберите {min} или касније вријеме.',
  rangeOverflow: 'Одаберите {max} или раније вријеме.',
  unavailable: 'Ово вријеме није доступно.',
});
