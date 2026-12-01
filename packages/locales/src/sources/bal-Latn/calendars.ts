// Balochi (Latin script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Gwastagén máh',
  nextMonth: 'Démay máh',
  previousYear: 'Gwastagén sál',
  nextYear: 'Démay sál',
  previousDecade: 'Gwastagén dahekk',
  nextDecade: 'Démay dahekk',
  today: 'Maróchi',
  weekNumber: 'Hpt',
  weekNumberHeader: 'Haptag',
  weekNumberLabel: 'Haptag {week}',
  rangeStartSelected: 'Bongéjay tárikh: {date}',
  selectedRange: '{start} – {end}, {count} róch',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'rr',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'am',
  yearLabel: 'sál',
  monthLabel: 'máh',
  dayLabel: 'róch',
  hourLabel: 'ganthah',
  minuteLabel: 'meletth',
  secondLabel: 'katrah',
  dayPeriodLabel: 'bél',
  empty: 'Hálig',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tárikh gechén kan',
  chooseDateTime: 'Tárikh o wahd gechén kan',
  clear: 'Sáp kanag',
  close: 'Bandh kanag',
  time: 'Wahd',
  timeList: 'Wahdáni lest',
  rangeUnderflow: '{min} yá ach áiá rand gechén kan.',
  rangeOverflow: '{max} yá ach áiá pésar gechén kan.',
  unavailable: 'É tárikh gechén kanag nabit.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tárikháni band gechén kan',
  startDate: 'Bongéjay tárikh',
  endDate: 'Halásay tárikh',
  presets: 'Tayárén band',
  apply: 'Kárá bar',
  cancel: 'Bátel kanag',
  clear: 'Sáp kanag',
  selectedDays: '{count} róch',
  noRange: 'Hech band gechén nabutag',
  rangeUnderflow: '{min} yá ach áiá rand gechén kan.',
  rangeOverflow: '{max} yá ach áiá pésar gechén kan.',
  tooShort: 'Kamm ach kamm {min} róch gechén kan.',
  tooLong: 'Gésh ach gésh {max} róch gechén kan.',
  reversed: 'Halásay tárikh ach bongéjay tárikhá pésar ent.',
  unavailable: 'É bandá yak tárikhé ast ke gechén kanag nabit.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Wahd gechén kan',
  clear: 'Sáp kanag',
  timeList: 'Wahdáni lest',
  rangeUnderflow: '{min} yá ach áiá rand gechén kan.',
  rangeOverflow: '{max} yá ach áiá pésar gechén kan.',
  unavailable: 'É wahd gechén kanag nabit.',
});
