// Romansh (Rumantsch Grischun) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mais precedent',
  nextMonth: 'Proxim mais',
  previousYear: 'Onn precedent',
  nextYear: 'Proxim onn',
  previousDecade: 'Decenni precedent',
  nextDecade: 'Proxim decenni',
  today: 'Oz',
  weekNumber: 'Em.',
  weekNumberHeader: 'Emna',
  weekNumberLabel: 'Emna {week}',
  rangeStartSelected: '{date} tschernì sco data da cumenzament',
  selectedRange: { one: '{start} – {end}, {count} di', other: '{start} – {end}, {count} dis' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'oooo',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'onn',
  monthLabel: 'mais',
  dayLabel: 'di',
  hourLabel: 'ura',
  minuteLabel: 'minuta',
  secondLabel: 'secunda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vid',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tscherner la data',
  chooseDateTime: 'Tscherner la data e l’ura',
  clear: 'Svidar',
  close: 'Serrar',
  time: 'Ura',
  timeList: 'Uras',
  rangeUnderflow: 'Tscherna {min} u pli tard.',
  rangeOverflow: 'Tscherna {max} u pli baud.',
  unavailable: 'Questa data n’è betg disponibla.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tscherner la perioda',
  startDate: 'Data da cumenzament',
  endDate: 'Data da la fin',
  presets: 'Preselecziuns',
  apply: 'Applitgar',
  cancel: 'Interrumper',
  clear: 'Svidar',
  selectedDays: { one: '{count} di', other: '{count} dis' },
  noRange: 'Nagina perioda tschernida',
  rangeUnderflow: 'Tscherna {min} u pli tard.',
  rangeOverflow: 'Tscherna {max} u pli baud.',
  tooShort: { one: 'Tscherna almain {min} di.', other: 'Tscherna almain {min} dis.' },
  tooLong: { one: 'Tscherna maximalmain {max} di.', other: 'Tscherna maximalmain {max} dis.' },
  reversed: 'La data da la fin è avant la data da cumenzament.',
  unavailable: 'La perioda cuntegna ina data betg disponibla.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tscherner l’ura',
  clear: 'Svidar',
  timeList: 'Uras',
  rangeUnderflow: 'Tscherna {min} u pli tard.',
  rangeOverflow: 'Tscherna {max} u pli baud.',
  unavailable: 'Quest’ura n’è betg disponibla.',
});
