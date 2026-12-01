// Northern Sotho (Sesotho sa Leboa) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Kgwedi ye e fetilego',
  nextMonth: 'Kgwedi ye e latelago',
  previousYear: 'Ngwaga wo o fetilego',
  nextYear: 'Ngwaga wo o latelago',
  previousDecade: 'Ngwagasome wo o fetilego',
  nextDecade: 'Ngwagasome wo o latelago',
  today: 'Lehono',
  weekNumber: 'Bk',
  weekNumberHeader: 'Beke',
  weekNumberLabel: 'Beke {week}',
  rangeStartSelected: 'Letšatši la go thoma le kgethilwe: {date}',
  selectedRange: { one: '{start} go fihla ka {end}, letšatši le {count}', other: '{start} go fihla ka {end}, matšatši a {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'nnnn',
  monthPlaceholder: 'kk',
  dayPlaceholder: 'll',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ngwaga',
  monthLabel: 'kgwedi',
  dayLabel: 'letšatši',
  hourLabel: 'iri',
  minuteLabel: 'motsotso',
  secondLabel: 'motsotswana',
  dayPeriodLabel: 'AM/PM',
  empty: 'Ga go na selo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Kgetha letšatšikgwedi',
  chooseDateTime: 'Kgetha letšatšikgwedi le nako',
  clear: 'Hlakola',
  close: 'Tswalela',
  time: 'Nako',
  timeList: 'Dinako',
  rangeUnderflow: 'Kgetha {min} goba ka morago.',
  rangeOverflow: 'Kgetha {max} goba pele ga moo.',
  unavailable: 'Letšatšikgwedi le ga le hwetšagale.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Kgetha sebaka sa matšatši',
  startDate: 'Letšatši la go thoma',
  endDate: 'Letšatši la go fetša',
  presets: 'Dikgetho tše di beakantšwego',
  apply: 'Diriša',
  cancel: 'Khansela',
  clear: 'Hlakola',
  selectedDays: { one: 'Letšatši le {count}', other: 'Matšatši a {count}' },
  noRange: 'Ga go sebaka seo se kgethilwego',
  rangeUnderflow: 'Kgetha {min} goba ka morago.',
  rangeOverflow: 'Kgetha {max} goba pele ga moo.',
  tooShort: 'Palo ya matšatši e swanetše go ba bonyane {min}.',
  tooLong: 'Palo ya matšatši e se fete {max}.',
  reversed: 'Letšatši la go fetša le pele ga letšatši la go thoma.',
  unavailable: 'Sebaka se se kgethilwego se akaretša letšatši leo le sa hwetšagalego.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Kgetha nako',
  clear: 'Hlakola',
  timeList: 'Dinako',
  rangeUnderflow: 'Kgetha {min} goba ka morago.',
  rangeOverflow: 'Kgetha {max} goba pele ga moo.',
  unavailable: 'Nako ye ga e hwetšagale.',
});
