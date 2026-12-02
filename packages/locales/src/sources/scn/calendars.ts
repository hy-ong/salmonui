// Sicilian text of the @salmonui/calendars families. Sicilian plural categories
// are one, many and other; "many" (a million and up) puts "di" before the noun.
// Field names follow the CLDR Sicilian date fields.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Misi pricidenti',
  nextMonth: 'Misi pròssimu',
  previousYear: 'Annu pricidenti',
  nextYear: 'Annu pròssimu',
  previousDecade: 'Dicinniu pricidenti',
  nextDecade: 'Dicinniu pròssimu',
  today: 'Oji',
  weekNumber: 'Sim.',
  weekNumberHeader: 'Simana',
  weekNumberLabel: 'Simana {week}',
  rangeStartSelected: 'Data di principiu scigghiuta: {date}',
  selectedRange: { one: '{start} – {end}, {count} jornu', many: '{start} – {end}, {count} di jorna', other: '{start} – {end}, {count} jorna' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'jj',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR Sicilian writes the day periods as AM / PM, which the field shows.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'annu',
  monthLabel: 'misi',
  dayLabel: 'jornu',
  hourLabel: 'ura',
  minuteLabel: 'minutu',
  secondLabel: 'sicunnu',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vacanti',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Scegghi na data',
  chooseDateTime: 'Scegghi data e ura',
  clear: 'Scancella',
  close: 'Chiùi',
  time: 'Ura',
  timeList: 'Uri',
  rangeUnderflow: 'Scegghi {min} o doppu.',
  rangeOverflow: 'Scegghi {max} o prima.',
  unavailable: 'Sta data nun è dispunìbbili.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Scegghi un ntirvallu di dati',
  startDate: 'Data di principiu',
  endDate: 'Data di fini',
  presets: 'Ntirvalli pronti',
  apply: 'Apprica',
  cancel: 'Annulla',
  clear: 'Scancella',
  selectedDays: { one: '{count} jornu', many: '{count} di jorna', other: '{count} jorna' },
  noRange: 'Nuddu ntirvallu scigghiutu',
  rangeUnderflow: 'Scegghi {min} o doppu.',
  rangeOverflow: 'Scegghi {max} o prima.',
  tooShort: { one: 'Scegghi armenu {min} jornu.', many: 'Scegghi armenu {min} di jorna.', other: 'Scegghi armenu {min} jorna.' },
  tooLong: { one: 'Scegghi ô cchiù {max} jornu.', many: 'Scegghi ô cchiù {max} di jorna.', other: 'Scegghi ô cchiù {max} jorna.' },
  reversed: 'A data di fini veni prima dâ data di principiu.',
  unavailable: 'U ntirvallu cunteni na data nun dispunìbbili.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Scegghi l’ura',
  clear: 'Scancella',
  timeList: 'Uri',
  rangeUnderflow: 'Scegghi {min} o doppu.',
  rangeOverflow: 'Scegghi {max} o prima.',
  unavailable: 'St’ura nun è dispunìbbili.',
});
