// sv text of the @salmonui/calendars families (see ../sv.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Föregående månad',
  nextMonth: 'Nästa månad',
  previousYear: 'Föregående år',
  nextYear: 'Nästa år',
  previousDecade: 'Föregående årtionde',
  nextDecade: 'Nästa årtionde',
  today: 'I dag',
  quarterLabel: 'K{quarter}',
  weekNumber: 'V.',
  weekNumberHeader: 'Vecka',
  weekNumberLabel: 'Vecka {week}',
  rangeStartSelected: 'Valt startdatum: {date}',
  rangeEndSelected: 'Valt slutdatum: {date}',
  selectedRange: { one: '{start} till och med {end}, {count} dag', other: '{start} till och med {end}, {count} dagar' },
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
  dayPeriodPlaceholder: 'fm',
  yearLabel: 'år',
  quarterLabel: 'kvartal',
  monthLabel: 'månad',
  weekLabel: 'vecka',
  dayLabel: 'dag',
  hourLabel: 'timme',
  minuteLabel: 'minut',
  secondLabel: 'sekund',
  dayPeriodLabel: 'fm/em',
  empty: 'Tomt',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Välj datum',
  chooseDateTime: 'Välj datum och tid',
  clear: 'Rensa',
  close: 'Stäng',
  time: 'Tid',
  timeList: 'Tider',
  rangeUnderflow: 'Välj {min} eller senare.',
  rangeOverflow: 'Välj {max} eller tidigare.',
  unavailable: 'Datumet är inte tillgängligt.',
  now: 'Nu',
  apply: 'Använd',
  cancel: 'Avbryt',
  presets: 'Förval',
  removeDate: 'Ta bort {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Välj datumintervall',
  startDate: 'Startdatum',
  endDate: 'Slutdatum',
  startTime: 'Starttid',
  endTime: 'Sluttid',
  presets: 'Förval',
  apply: 'Använd',
  cancel: 'Avbryt',
  clear: 'Rensa',
  selectedDays: { one: '{count} dag', other: '{count} dagar' },
  noRange: 'Inget datumintervall valt',
  rangeUnderflow: 'Välj {min} eller senare.',
  rangeOverflow: 'Välj {max} eller tidigare.',
  tooShort: { one: 'Välj minst {min} dag.', other: 'Välj minst {min} dagar.' },
  tooLong: { one: 'Välj högst {max} dag.', other: 'Välj högst {max} dagar.' },
  reversed: 'Slutdatumet infaller före startdatumet.',
  unavailable: 'Datumintervallet innehåller ett datum som inte är tillgängligt.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Välj tid',
  clear: 'Rensa',
  timeList: 'Tider',
  rangeUnderflow: 'Välj {min} eller senare.',
  rangeOverflow: 'Välj {max} eller tidigare.',
  unavailable: 'Tiden är inte tillgänglig.',
  now: 'Nu',
  apply: 'Använd',
  cancel: 'Avbryt',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Välj tid',
  startTime: 'Starttid',
  endTime: 'Sluttid',
  apply: 'Använd',
  cancel: 'Avbryt',
  clear: 'Rensa',
  now: 'Nu',
  presets: 'Förval',
  rangeUnderflow: 'Välj {min} eller senare.',
  rangeOverflow: 'Välj {max} eller tidigare.',
  unavailable: 'Tiden är inte tillgänglig.',
});
