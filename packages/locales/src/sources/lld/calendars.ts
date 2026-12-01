// Ladin (Val Badia, the variety of the CLDR lld data) text of the
// @salmonui/calendars families. Day, month and year words follow CLDR lld
// (de/dis, mëis/mëisc, ann/agn); `many` (millions) reads like `other`.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mëis da denant',
  nextMonth: 'Mëis che vëgn',
  previousYear: 'Ann da denant',
  nextYear: 'Ann che vëgn',
  previousDecade: 'Dezeni da denant',
  nextDecade: 'Dezeni che vëgn',
  today: 'Incö',
  weekNumber: 'Ed.',
  weekNumberHeader: 'Edema',
  weekNumberLabel: 'Edema {week}',
  rangeStartSelected: 'Data de inize: {date}',
  selectedRange: { one: '{start} – {end}, {count} de', many: '{start} – {end}, {count} dis', other: '{start} – {end}, {count} dis' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ann',
  monthLabel: 'mëis',
  dayLabel: 'de',
  hourLabel: 'ora',
  minuteLabel: 'menüt',
  secondLabel: 'secunt',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vöt',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tó fora la data',
  chooseDateTime: 'Tó fora data y ora',
  clear: 'Svödé',
  close: 'Stlüje',
  time: 'Ora',
  timeList: 'Ores',
  rangeUnderflow: 'Tó fora {min} o plü tert.',
  rangeOverflow: 'Tó fora {max} o plü adora.',
  unavailable: 'Chësta data n’é nia disponibla.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tó fora l’interval de dates',
  startDate: 'Data de inize',
  endDate: 'Data de fin',
  presets: 'Predefiniziuns',
  apply: 'Apliché',
  cancel: 'Anulé',
  clear: 'Svödé',
  selectedDays: { one: '{count} de', many: '{count} dis', other: '{count} dis' },
  noRange: 'Degun interval selezioné',
  rangeUnderflow: 'Tó fora {min} o plü tert.',
  rangeOverflow: 'Tó fora {max} o plü adora.',
  tooShort: { one: 'Tó fora almanco {min} de.', many: 'Tó fora almanco {min} dis.', other: 'Tó fora almanco {min} dis.' },
  tooLong: { one: 'Tó fora al plü {max} de.', many: 'Tó fora al plü {max} dis.', other: 'Tó fora al plü {max} dis.' },
  reversed: 'La data de fin é dan la data de inize.',
  unavailable: 'L’interval contëgn na data nia disponibla.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tó fora l’ora',
  clear: 'Svödé',
  timeList: 'Ores',
  rangeUnderflow: 'Tó fora {min} o plü tert.',
  rangeOverflow: 'Tó fora {max} o plü adora.',
  unavailable: 'Chësta ora n’é nia disponibla.',
});
