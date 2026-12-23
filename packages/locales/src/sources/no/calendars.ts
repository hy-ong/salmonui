// Norwegian (Bokmål) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Forrige måned',
  nextMonth: 'Neste måned',
  previousYear: 'Forrige år',
  nextYear: 'Neste år',
  previousDecade: 'Forrige tiår',
  nextDecade: 'Neste tiår',
  today: 'I dag',
  quarterLabel: 'K{quarter}',
  weekNumber: 'Uke',
  weekNumberHeader: 'Uke',
  weekNumberLabel: 'Uke {week}',
  rangeStartSelected: '{date} er valgt som startdato',
  rangeEndSelected: '{date} er valgt som sluttdato',
  selectedRange: { one: '{start} til {end}, {count} dag', other: '{start} til {end}, {count} dager' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'åååå',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a.m.',
  yearLabel: 'år',
  quarterLabel: 'kvartal',
  monthLabel: 'måned',
  weekLabel: 'uke',
  dayLabel: 'dag',
  hourLabel: 'time',
  minuteLabel: 'minutt',
  secondLabel: 'sekund',
  dayPeriodLabel: 'a.m./p.m.',
  empty: 'Tomt',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Velg dato',
  chooseDateTime: 'Velg dato og klokkeslett',
  clear: 'Tøm',
  close: 'Lukk',
  time: 'Klokkeslett',
  timeList: 'Klokkeslett',
  rangeUnderflow: 'Velg {min} eller senere.',
  rangeOverflow: 'Velg {max} eller tidligere.',
  unavailable: 'Denne datoen er ikke tilgjengelig.',
  now: 'Nå',
  apply: 'Bruk',
  cancel: 'Avbryt',
  presets: 'Forhåndsvalg',
  removeDate: 'Fjern {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Velg datoperiode',
  startDate: 'Startdato',
  endDate: 'Sluttdato',
  startTime: 'Starttidspunkt',
  endTime: 'Sluttidspunkt',
  presets: 'Forhåndsvalg',
  apply: 'Bruk',
  cancel: 'Avbryt',
  clear: 'Tøm',
  selectedDays: { one: '{count} dag', other: '{count} dager' },
  noRange: 'Ingen periode er valgt',
  rangeUnderflow: 'Velg {min} eller senere.',
  rangeOverflow: 'Velg {max} eller tidligere.',
  tooShort: { one: 'Velg minst {min} dag.', other: 'Velg minst {min} dager.' },
  tooLong: { one: 'Velg høyst {max} dag.', other: 'Velg høyst {max} dager.' },
  reversed: 'Sluttdatoen er før startdatoen.',
  unavailable: 'Perioden inneholder en dato som ikke er tilgjengelig.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Velg klokkeslett',
  clear: 'Tøm',
  timeList: 'Klokkeslett',
  rangeUnderflow: 'Velg {min} eller senere.',
  rangeOverflow: 'Velg {max} eller tidligere.',
  unavailable: 'Dette klokkeslettet er ikke tilgjengelig.',
  now: 'Nå',
  apply: 'Bruk',
  cancel: 'Avbryt',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Velg klokkeslett',
  startTime: 'Starttidspunkt',
  endTime: 'Sluttidspunkt',
  apply: 'Bruk',
  cancel: 'Avbryt',
  clear: 'Tøm',
  now: 'Nå',
  presets: 'Forhåndsvalg',
  rangeUnderflow: 'Velg {min} eller senere.',
  rangeOverflow: 'Velg {max} eller tidligere.',
  unavailable: 'Dette klokkeslettet er ikke tilgjengelig.',
});
