// Tuvan text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Мурнуку ай',
  nextMonth: 'Дараазында ай',
  previousYear: 'Мурнуку чыл',
  nextYear: 'Дараазында чыл',
  previousDecade: 'Мурнуку он чыл',
  nextDecade: 'Дараазында он чыл',
  today: 'Бөгүн',
  weekNumber: 'Чед.',
  weekNumberHeader: 'Чедилик',
  weekNumberLabel: 'Чедилик: {week}',
  rangeStartSelected: 'Эгелээр хүн: {date}',
  selectedRange: '{start} – {end}, хүн саны: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'чччч',
  monthPlaceholder: 'аа',
  dayPlaceholder: 'хх',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'чыл',
  monthLabel: 'ай',
  dayLabel: 'хүн',
  hourLabel: 'шак',
  minuteLabel: 'минута',
  secondLabel: 'секунда',
  dayPeriodLabel: 'AM/PM',
  empty: 'Куруг',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Хүн шилиир',
  chooseDateTime: 'Хүн болгаш шак шилиир',
  clear: 'Арыглаар',
  close: 'Хаар',
  time: 'Шак',
  timeList: 'Шактар',
  rangeUnderflow: 'Эң эрте хүн: {min}.',
  rangeOverflow: 'Эң орай хүн: {max}.',
  unavailable: 'Бо хүннү шилип болбас.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Хүннер үезин шилиир',
  startDate: 'Эгелээр хүн',
  endDate: 'Төнер хүн',
  presets: 'Белен шилилгелер',
  apply: 'Ажыглаар',
  cancel: 'Соксадыр',
  clear: 'Арыглаар',
  selectedDays: 'Хүн саны: {count}',
  noRange: 'Хүннер үези шилиттинмээн',
  rangeUnderflow: 'Эң эрте хүн: {min}.',
  rangeOverflow: 'Эң орай хүн: {max}.',
  tooShort: 'Эң аз дээрге {min} хүн шилиңер.',
  tooLong: 'Эң хөй дээрге {max} хүн шилиңер.',
  reversed: 'Төнер хүн эгелээр хүнден мурнунда турар.',
  unavailable: 'Шилиттинген үе иштинде шилип болбас хүн бар.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Шак шилиир',
  clear: 'Арыглаар',
  timeList: 'Шактар',
  rangeUnderflow: 'Эң эрте шак: {min}.',
  rangeOverflow: 'Эң орай шак: {max}.',
  unavailable: 'Бо шакты шилип болбас.',
});
