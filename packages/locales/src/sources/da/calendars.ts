// da text of the @salmonui/calendars families (see ../da.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Forrige måned',
  nextMonth: 'Næste måned',
  previousYear: 'Forrige år',
  nextYear: 'Næste år',
  previousDecade: 'Forrige årti',
  nextDecade: 'Næste årti',
  today: 'I dag',
  quarterLabel: '{quarter}. kvt.',
  weekNumber: 'Uge',
  weekNumberHeader: 'Uge',
  weekNumberLabel: 'Uge {week}',
  rangeStartSelected: 'Valgt startdato: {date}',
  rangeEndSelected: 'Valgt slutdato: {date}',
  selectedRange: { one: '{start} til og med {end}, {count} dag', other: '{start} til og med {end}, {count} dage' },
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
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'år',
  quarterLabel: 'kvartal',
  monthLabel: 'måned',
  weekLabel: 'uge',
  dayLabel: 'dag',
  hourLabel: 'time',
  minuteLabel: 'minut',
  secondLabel: 'sekund',
  dayPeriodLabel: 'AM/PM',
  empty: 'Tom',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Vælg dato',
  chooseDateTime: 'Vælg dato og klokkeslæt',
  clear: 'Ryd',
  close: 'Luk',
  time: 'Klokkeslæt',
  timeList: 'Klokkeslæt',
  rangeUnderflow: 'Vælg {min} eller senere.',
  rangeOverflow: 'Vælg {max} eller tidligere.',
  unavailable: 'Denne dato er ikke tilgængelig.',
  now: 'Nu',
  apply: 'Anvend',
  cancel: 'Annuller',
  presets: 'Forudindstillinger',
  removeDate: 'Fjern {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vælg datointerval',
  startDate: 'Startdato',
  endDate: 'Slutdato',
  startTime: 'Starttidspunkt',
  endTime: 'Sluttidspunkt',
  presets: 'Forudindstillinger',
  apply: 'Anvend',
  cancel: 'Annuller',
  clear: 'Ryd',
  selectedDays: { one: '{count} dag', other: '{count} dage' },
  noRange: 'Der er ikke valgt et datointerval',
  rangeUnderflow: 'Vælg {min} eller senere.',
  rangeOverflow: 'Vælg {max} eller tidligere.',
  tooShort: { one: 'Vælg mindst {min} dag.', other: 'Vælg mindst {min} dage.' },
  tooLong: { one: 'Vælg højst {max} dag.', other: 'Vælg højst {max} dage.' },
  reversed: 'Slutdatoen ligger før startdatoen.',
  unavailable: 'Datointervallet indeholder en dato, der ikke er tilgængelig.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vælg klokkeslæt',
  clear: 'Ryd',
  timeList: 'Klokkeslæt',
  rangeUnderflow: 'Vælg {min} eller senere.',
  rangeOverflow: 'Vælg {max} eller tidligere.',
  unavailable: 'Dette klokkeslæt er ikke tilgængeligt.',
  now: 'Nu',
  apply: 'Anvend',
  cancel: 'Annuller',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vælg klokkeslæt',
  startTime: 'Starttidspunkt',
  endTime: 'Sluttidspunkt',
  apply: 'Anvend',
  cancel: 'Annuller',
  clear: 'Ryd',
  now: 'Nu',
  presets: 'Forudindstillinger',
  rangeUnderflow: 'Vælg {min} eller senere.',
  rangeOverflow: 'Vælg {max} eller tidligere.',
  unavailable: 'Dette klokkeslæt er ikke tilgængeligt.',
});
