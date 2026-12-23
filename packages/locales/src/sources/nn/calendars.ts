// Norwegian Nynorsk text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Førre månad',
  nextMonth: 'Neste månad',
  previousYear: 'Førre år',
  nextYear: 'Neste år',
  previousDecade: 'Førre tiår',
  nextDecade: 'Neste tiår',
  today: 'I dag',
  quarterLabel: 'K{quarter}',
  weekNumber: 'V.',
  weekNumberHeader: 'Veke',
  weekNumberLabel: 'Veke {week}',
  rangeStartSelected: '{date} er vald som startdato',
  rangeEndSelected: '{date} er vald som sluttdato',
  selectedRange: { one: '{start} til {end}, {count} dag', other: '{start} til {end}, {count} dagar' },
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
  dayPeriodPlaceholder: 'f.m.',
  yearLabel: 'år',
  quarterLabel: 'kvartal',
  monthLabel: 'månad',
  weekLabel: 'veke',
  dayLabel: 'dag',
  hourLabel: 'time',
  minuteLabel: 'minutt',
  secondLabel: 'sekund',
  dayPeriodLabel: 'f.m./e.m.',
  empty: 'Ikkje utfylt',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Vel dato',
  chooseDateTime: 'Vel dato og klokkeslett',
  clear: 'Tøm',
  close: 'Lukk',
  time: 'Klokkeslett',
  timeList: 'Klokkeslett',
  rangeUnderflow: 'Vel {min} eller seinare.',
  rangeOverflow: 'Vel {max} eller tidlegare.',
  unavailable: 'Denne datoen er ikkje tilgjengeleg.',
  now: 'No',
  apply: 'Bruk',
  cancel: 'Avbryt',
  presets: 'Faste periodar',
  removeDate: 'Fjern {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vel periode',
  startDate: 'Startdato',
  endDate: 'Sluttdato',
  startTime: 'Starttidspunkt',
  endTime: 'Sluttidspunkt',
  presets: 'Faste periodar',
  apply: 'Bruk',
  cancel: 'Avbryt',
  clear: 'Tøm',
  selectedDays: { one: '{count} dag', other: '{count} dagar' },
  noRange: 'Ingen periode er vald',
  rangeUnderflow: 'Vel {min} eller seinare.',
  rangeOverflow: 'Vel {max} eller tidlegare.',
  tooShort: { one: 'Vel minst {min} dag.', other: 'Vel minst {min} dagar.' },
  tooLong: { one: 'Vel høgst {max} dag.', other: 'Vel høgst {max} dagar.' },
  reversed: 'Sluttdatoen er før startdatoen.',
  unavailable: 'Perioden inneheld ein dato som ikkje er tilgjengeleg.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vel klokkeslett',
  clear: 'Tøm',
  timeList: 'Klokkeslett',
  rangeUnderflow: 'Vel {min} eller seinare.',
  rangeOverflow: 'Vel {max} eller tidlegare.',
  unavailable: 'Dette klokkeslettet er ikkje tilgjengeleg.',
  now: 'No',
  apply: 'Bruk',
  cancel: 'Avbryt',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vel klokkeslett',
  startTime: 'Starttidspunkt',
  endTime: 'Sluttidspunkt',
  apply: 'Bruk',
  cancel: 'Avbryt',
  clear: 'Tøm',
  now: 'No',
  presets: 'Faste periodar',
  rangeUnderflow: 'Vel {min} eller seinare.',
  rangeOverflow: 'Vel {max} eller tidlegare.',
  unavailable: 'Dette klokkeslettet er ikkje tilgjengeleg.',
});
