// Tatar text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Алдагы ай',
  nextMonth: 'Киләсе ай',
  previousYear: 'Алдагы ел',
  nextYear: 'Киләсе ел',
  previousDecade: 'Алдагы ун ел',
  nextDecade: 'Киләсе ун ел',
  today: 'Бүген',
  weekNumber: 'Атна',
  weekNumberHeader: 'Атна',
  weekNumberLabel: 'Атна {week}',
  rangeStartSelected: 'Башлангыч дата итеп сайланды: {date}',
  selectedRange: '{start} – {end}, {count} көн',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ееее',
  monthPlaceholder: 'аа',
  dayPlaceholder: 'кк',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ел',
  monthLabel: 'ай',
  dayLabel: 'көн',
  hourLabel: 'сәгать',
  minuteLabel: 'минут',
  secondLabel: 'секунд',
  dayPeriodLabel: 'AM/PM',
  empty: 'Буш',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Датаны сайлау',
  chooseDateTime: 'Дата һәм вакытны сайлау',
  clear: 'Чистарту',
  close: 'Ябу',
  time: 'Вакыт',
  timeList: 'Вакытлар',
  rangeUnderflow: 'Иң иртә дата: {min}.',
  rangeOverflow: 'Иң соңгы дата: {max}.',
  unavailable: 'Бу дата мөмкин түгел.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Дата аралыгын сайлау',
  startDate: 'Башлангыч дата',
  endDate: 'Ахыргы дата',
  presets: 'Әзер аралыклар',
  apply: 'Куллану',
  cancel: 'Баш тарту',
  clear: 'Чистарту',
  selectedDays: '{count} көн',
  noRange: 'Аралык сайланмаган',
  rangeUnderflow: 'Иң иртә дата: {min}.',
  rangeOverflow: 'Иң соңгы дата: {max}.',
  tooShort: { other: 'Кимендә {min} көн сайлагыз.' },
  tooLong: { other: 'Күп дигәндә {max} көн сайлагыз.' },
  reversed: 'Ахыргы дата башлангыч датадан алдарак.',
  unavailable: 'Аралыкта мөмкин булмаган дата бар.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Вакытны сайлау',
  clear: 'Чистарту',
  timeList: 'Вакытлар',
  rangeUnderflow: 'Иң иртә вакыт: {min}.',
  rangeOverflow: 'Иң соңгы вакыт: {max}.',
  unavailable: 'Бу вакыт мөмкин түгел.',
});
