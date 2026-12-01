// Bashkir text of the @salmonui/calendars families.
// Nouns stay singular after a number, so the counts need no plural forms.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Алдағы ай',
  nextMonth: 'Киләһе ай',
  previousYear: 'Алдағы йыл',
  nextYear: 'Киләһе йыл',
  previousDecade: 'Алдағы ун йыллыҡ',
  nextDecade: 'Киләһе ун йыллыҡ',
  today: 'Бөгөн',
  weekNumber: 'Аҙ.',
  weekNumberHeader: 'Аҙна',
  weekNumberLabel: 'Аҙна {week}',
  rangeStartSelected: 'Башланғыс дата итеп һайланды: {date}',
  selectedRange: '{start} – {end}, {count} көн',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'йййй',
  monthPlaceholder: 'аа',
  dayPlaceholder: 'кк',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ТТ',
  yearLabel: 'йыл',
  monthLabel: 'ай',
  dayLabel: 'көн',
  hourLabel: 'сәғәт',
  minuteLabel: 'минут',
  secondLabel: 'секунд',
  dayPeriodLabel: 'ТТ/ТҺ',
  empty: 'Буш',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Дата һайлау',
  chooseDateTime: 'Дата һәм ваҡыт һайлау',
  clear: 'Таҙартыу',
  close: 'Ябыу',
  time: 'Ваҡыт',
  timeList: 'Ваҡыттар',
  rangeUnderflow: 'Һайлағыҙ: {min} йәки унан һуңыраҡ.',
  rangeOverflow: 'Һайлағыҙ: {max} йәки унан иртәрәк.',
  unavailable: 'Был датаны һайлап булмай.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Даталар арауығын һайлау',
  startDate: 'Башланғыс дата',
  endDate: 'Аҙаҡҡы дата',
  presets: 'Әҙер варианттар',
  apply: 'Ҡулланыу',
  cancel: 'Баш тартыу',
  clear: 'Таҙартыу',
  selectedDays: '{count} көн',
  noRange: 'Арауыҡ һайланмаған',
  rangeUnderflow: 'Һайлағыҙ: {min} йәки унан һуңыраҡ.',
  rangeOverflow: 'Һайлағыҙ: {max} йәки унан иртәрәк.',
  tooShort: 'Кәмендә {min} көн һайлағыҙ.',
  tooLong: 'Иң күбе {max} көн һайлағыҙ.',
  reversed: 'Аҙаҡҡы дата башланғыс датанан алда тора.',
  unavailable: 'Арауыҡта һайлап булмай торған дата бар.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Ваҡыт һайлау',
  clear: 'Таҙартыу',
  timeList: 'Ваҡыттар',
  rangeUnderflow: 'Һайлағыҙ: {min} йәки унан һуңыраҡ.',
  rangeOverflow: 'Һайлағыҙ: {max} йәки унан иртәрәк.',
  unavailable: 'Был ваҡытты һайлап булмай.',
});
