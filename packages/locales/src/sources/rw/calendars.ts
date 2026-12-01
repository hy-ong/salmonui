// Kinyarwanda text of the @salmonui/calendars families. Kinyarwanda has no
// CLDR plural rules (only "other"); "=1" gives the singular noun class
// (umunsi / iminsi) where the component supports it.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ukwezi gushize',
  nextMonth: 'Ukwezi gutaha',
  previousYear: 'Umwaka ushize',
  nextYear: 'Umwaka utaha',
  previousDecade: 'Imyaka icumi ishize',
  nextDecade: 'Imyaka icumi itaha',
  today: 'Uyu munsi',
  weekNumber: 'Icyum.',
  weekNumberHeader: 'Icyumweru',
  weekNumberLabel: 'Icyumweru {week}',
  rangeStartSelected: 'Itariki itangira: {date}',
  selectedRange: { '=1': 'Kuva {start} kugeza {end}, umunsi 1', other: 'Kuva {start} kugeza {end}, iminsi {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'uuuu',
  monthPlaceholder: 'kk',
  dayPlaceholder: 'ii',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // Intl writes the Kinyarwanda day periods as AM / PM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'umwaka',
  monthLabel: 'ukwezi',
  dayLabel: 'umunsi',
  hourLabel: 'isaha',
  minuteLabel: 'umunota',
  secondLabel: 'isegonda',
  dayPeriodLabel: "igice cy'umunsi",
  empty: 'Nta kirimo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Hitamo itariki',
  chooseDateTime: "Hitamo itariki n'isaha",
  clear: 'Siba',
  close: 'Funga',
  time: 'Isaha',
  timeList: 'Amasaha',
  rangeUnderflow: 'Hitamo {min} cyangwa nyuma yaho.',
  rangeOverflow: 'Hitamo {max} cyangwa mbere yaho.',
  unavailable: 'Iyi tariki ntiboneka.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: "Hitamo intera y'amatariki",
  startDate: 'Itariki itangira',
  endDate: 'Itariki irangira',
  presets: 'Ibyateganyijwe',
  apply: 'Emeza',
  cancel: 'Hagarika',
  clear: 'Siba',
  selectedDays: { '=1': 'Umunsi 1', other: 'Iminsi {count}' },
  noRange: 'Nta ntera yatoranyijwe',
  rangeUnderflow: 'Hitamo {min} cyangwa nyuma yaho.',
  rangeOverflow: 'Hitamo {max} cyangwa mbere yaho.',
  tooShort: { '=1': 'Hitamo nibura umunsi 1.', other: 'Hitamo nibura iminsi {min}.' },
  tooLong: { '=1': 'Hitamo umunsi utarenze 1.', other: 'Hitamo iminsi itarenze {max}.' },
  reversed: "Itariki irangira iri mbere y'itariki itangira.",
  unavailable: 'Iyi ntera irimo itariki itaboneka.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Hitamo isaha',
  clear: 'Siba',
  timeList: 'Amasaha',
  rangeUnderflow: 'Hitamo {min} cyangwa nyuma yaho.',
  rangeOverflow: 'Hitamo {max} cyangwa mbere yaho.',
  unavailable: 'Iyi saha ntiboneka.',
});
