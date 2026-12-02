// Makhuwa text of the @salmonui/calendars families. Counts follow a label
// ("Mahiku: {count}") so that no numeral has to agree with a noun class.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mweeri ovinre',
  nextMonth: 'Mweeri onrwa',
  previousYear: 'Eyaakha evinre',
  nextYear: 'Eyaakha enrwa',
  previousDecade: 'Iyaakha muloko sivinre',
  nextDecade: 'Iyaakha muloko sinrwa',
  today: 'Olelo',
  weekNumber: 'Esum.',
  weekNumberHeader: 'Esumana',
  weekNumberLabel: 'Esumana {week}',
  rangeStartSelected: 'Edata ya opacerya: {date}',
  selectedRange: { other: '{start} mpakha {end}, mahiku: {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'eyaakha',
  monthLabel: 'mweeri',
  dayLabel: 'nihiku',
  hourLabel: 'ewoora',
  minuteLabel: 'eminuutu',
  secondLabel: 'esekundu',
  dayPeriodLabel: 'AM/PM',
  empty: 'Khivo etthu',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Othanla edata',
  chooseDateTime: 'Othanla edata ni ewoora',
  clear: 'Otteeliha',
  close: 'Otthuka',
  time: 'Ewoora',
  timeList: 'Iwoora',
  rangeUnderflow: 'Muthanle {min} wala ovikana.',
  rangeOverflow: 'Muthanle {max} wala vakhaani.',
  unavailable: 'Edata ela khenniphwanyaneya.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Othanla mahiku',
  startDate: 'Edata ya opacerya',
  endDate: 'Edata ya omaliherya',
  presets: 'Ithanlo sooreheriwa',
  apply: 'Waplikari',
  cancel: 'Ohiya',
  clear: 'Otteeliha',
  selectedDays: { other: 'Mahiku: {count}' },
  noRange: 'Khivo mahiku athanliwe',
  rangeUnderflow: 'Muthanle {min} wala ovikana.',
  rangeOverflow: 'Muthanle {max} wala vakhaani.',
  tooShort: { other: 'Muthanle mahiku {min} wala ovikana.' },
  tooLong: { other: 'Muthanle mahiku {max} wala vakhaani.' },
  reversed: 'Edata ya omaliherya eri vakhaani ovikana edata ya opacerya.',
  unavailable: 'Mahiku athanliwe ari ni edata ehinniphwanyaneya.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Othanla ewoora',
  clear: 'Otteeliha',
  timeList: 'Iwoora',
  rangeUnderflow: 'Muthanle {min} wala ovikana.',
  rangeOverflow: 'Muthanle {max} wala vakhaani.',
  unavailable: 'Ewoora ela khenniphwanyaneya.',
});
