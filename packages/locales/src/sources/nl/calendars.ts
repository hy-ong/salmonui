// nl text of the @salmonui/calendars families (see ../nl.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Vorige maand',
  nextMonth: 'Volgende maand',
  previousYear: 'Vorig jaar',
  nextYear: 'Volgend jaar',
  previousDecade: 'Vorig decennium',
  nextDecade: 'Volgend decennium',
  today: 'Vandaag',
  quarterLabel: 'K{quarter}',
  weekNumber: 'Wk',
  weekNumberHeader: 'Week',
  weekNumberLabel: 'Week {week}',
  rangeStartSelected: 'Begindatum geselecteerd: {date}',
  rangeEndSelected: 'Einddatum geselecteerd: {date}',
  selectedRange: { one: '{start} tot en met {end}, {count} dag', other: '{start} tot en met {end}, {count} dagen' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'jjjj',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a.m.',
  yearLabel: 'jaar',
  quarterLabel: 'kwartaal',
  monthLabel: 'maand',
  weekLabel: 'week',
  dayLabel: 'dag',
  hourLabel: 'uur',
  minuteLabel: 'minuut',
  secondLabel: 'seconde',
  dayPeriodLabel: 'a.m./p.m.',
  empty: 'Leeg',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum kiezen',
  chooseDateTime: 'Datum en tijd kiezen',
  clear: 'Wissen',
  close: 'Sluiten',
  time: 'Tijd',
  timeList: 'Tijden',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of eerder.',
  unavailable: 'Deze datum is niet beschikbaar.',
  now: 'Nu',
  apply: 'Toepassen',
  cancel: 'Annuleren',
  presets: 'Voorinstellingen',
  removeDate: '{date} verwijderen',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Periode kiezen',
  startDate: 'Begindatum',
  endDate: 'Einddatum',
  startTime: 'Begintijd',
  endTime: 'Eindtijd',
  presets: 'Voorinstellingen',
  apply: 'Toepassen',
  cancel: 'Annuleren',
  clear: 'Wissen',
  selectedDays: { one: '{count} dag', other: '{count} dagen' },
  noRange: 'Geen periode geselecteerd',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of eerder.',
  tooShort: { one: 'Kies minimaal {min} dag.', other: 'Kies minimaal {min} dagen.' },
  tooLong: { one: 'Kies maximaal {max} dag.', other: 'Kies maximaal {max} dagen.' },
  reversed: 'De einddatum ligt vóór de begindatum.',
  unavailable: 'De periode bevat een datum die niet beschikbaar is.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tijd kiezen',
  clear: 'Wissen',
  timeList: 'Tijden',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of eerder.',
  unavailable: 'Deze tijd is niet beschikbaar.',
  now: 'Nu',
  apply: 'Toepassen',
  cancel: 'Annuleren',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tijd kiezen',
  startTime: 'Begintijd',
  endTime: 'Eindtijd',
  apply: 'Toepassen',
  cancel: 'Annuleren',
  clear: 'Wissen',
  now: 'Nu',
  presets: 'Voorinstellingen',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of eerder.',
  unavailable: 'Deze tijd is niet beschikbaar.',
});
