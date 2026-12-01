// Cebuano text of the @salmonui/calendars families. Nouns do not change with
// the number ("5 ka adlaw"); the Cebuano `one` also covers 0, 2, 3, 5...,
// so every form keeps the number.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Miaging bulan',
  nextMonth: 'Sunod nga bulan',
  previousYear: 'Miaging tuig',
  nextYear: 'Sunod nga tuig',
  previousDecade: 'Miaging dekada',
  nextDecade: 'Sunod nga dekada',
  today: 'Karong adlawa',
  weekNumber: 'Sem',
  weekNumberHeader: 'Semana',
  weekNumberLabel: 'Semana {week}',
  rangeStartSelected: 'Gipili ang {date} isip petsa sa pagsugod',
  selectedRange: '{start} hangtod {end}, {count} ka adlaw',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'tttt',
  monthPlaceholder: 'bb',
  dayPlaceholder: 'aa',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'tuig',
  monthLabel: 'bulan',
  dayLabel: 'adlaw',
  hourLabel: 'oras',
  minuteLabel: 'minuto',
  secondLabel: 'segundo',
  dayPeriodLabel: 'AM/PM',
  empty: 'Walay sulod',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pilia ang petsa',
  chooseDateTime: 'Pilia ang petsa ug oras',
  clear: 'Hawani',
  close: 'Isira',
  time: 'Oras',
  timeList: 'Mga oras',
  rangeUnderflow: 'Pilia ang {min} o human niini.',
  rangeOverflow: 'Pilia ang {max} o una niini.',
  unavailable: 'Dili magamit kini nga petsa.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilia ang gilay-on sa petsa',
  startDate: 'Petsa sa pagsugod',
  endDate: 'Petsa sa pagtapos',
  presets: 'Andam nga mga kapilian',
  apply: 'I-apply',
  cancel: 'Kanselahon',
  clear: 'Hawani',
  selectedDays: '{count} ka adlaw',
  noRange: 'Walay gipili nga gilay-on',
  rangeUnderflow: 'Pilia ang {min} o human niini.',
  rangeOverflow: 'Pilia ang {max} o una niini.',
  tooShort: 'Pagpili og labing menos {min} ka adlaw.',
  tooLong: 'Pagpili og dili molapas sa {max} ka adlaw.',
  reversed: 'Nauna ang petsa sa pagtapos kaysa petsa sa pagsugod.',
  unavailable: 'Adunay petsa sa gilay-on nga dili magamit.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pilia ang oras',
  clear: 'Hawani',
  timeList: 'Mga oras',
  rangeUnderflow: 'Pilia ang {min} o human niini.',
  rangeOverflow: 'Pilia ang {max} o una niini.',
  unavailable: 'Dili magamit kini nga oras.',
});
