// Friulian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mês precedent',
  nextMonth: 'Mês sucessîf',
  previousYear: 'An precedent',
  nextYear: 'An sucessîf',
  previousDecade: 'Deceni precedent',
  nextDecade: 'Deceni sucessîf',
  today: 'Vuê',
  weekNumber: 'Set.',
  weekNumberHeader: 'Setemane',
  weekNumberLabel: 'Setemane {week}',
  rangeStartSelected: 'Date di inizi selezionade: {date}',
  selectedRange: { one: 'Di {start} a {end}, {count} dì', other: 'Di {start} a {end}, {count} dîs' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a.',
  yearLabel: 'an',
  monthLabel: 'mês',
  dayLabel: 'dì',
  hourLabel: 'ore',
  minuteLabel: 'minût',
  secondLabel: 'secont',
  dayPeriodLabel: 'a./p.',
  empty: 'Vueit',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Sielç la date',
  chooseDateTime: 'Sielç date e ore',
  clear: 'Nete',
  close: 'Siere',
  time: 'Ore',
  timeList: 'Oraris',
  rangeUnderflow: 'Sielç {min} o plui tart.',
  rangeOverflow: 'Sielç {max} o plui adore.',
  unavailable: 'Cheste date no je disponibile.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: "Sielç l'interval di datis",
  startDate: 'Date di inizi',
  endDate: 'Date di fin',
  presets: 'Intervai predefinîts',
  apply: 'Apliche',
  cancel: 'Anule',
  clear: 'Nete',
  selectedDays: { one: '{count} dì', other: '{count} dîs' },
  noRange: 'Nissun interval selezionât',
  rangeUnderflow: 'Sielç {min} o plui tart.',
  rangeOverflow: 'Sielç {max} o plui adore.',
  tooShort: { one: 'Sielç almancul {min} dì.', other: 'Sielç almancul {min} dîs.' },
  tooLong: { one: 'Sielç al massim {max} dì.', other: 'Sielç al massim {max} dîs.' },
  reversed: 'La date di fin e je prime de date di inizi.',
  unavailable: "L'interval al inclût une date no disponibile.",
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: "Sielç l'ore",
  clear: 'Nete',
  timeList: 'Oraris',
  rangeUnderflow: 'Sielç {min} o plui tart.',
  rangeOverflow: 'Sielç {max} o plui adore.',
  unavailable: 'Cheste ore no je disponibile.',
});
