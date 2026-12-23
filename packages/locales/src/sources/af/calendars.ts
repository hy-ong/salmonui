// Afrikaans text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Vorige maand',
  nextMonth: 'Volgende maand',
  previousYear: 'Vorige jaar',
  nextYear: 'Volgende jaar',
  previousDecade: 'Vorige dekade',
  nextDecade: 'Volgende dekade',
  today: 'Vandag',
  quarterLabel: 'K{quarter}',
  weekNumber: 'Wk.',
  weekNumberHeader: 'Week',
  weekNumberLabel: 'Week {week}',
  rangeStartSelected: '{date} as begindatum gekies',
  rangeEndSelected: '{date} as einddatum gekies',
  selectedRange: { one: '{start} tot {end}, {count} dag', other: '{start} tot {end}, {count} dae' },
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
  dayPeriodPlaceholder: 'vm.',
  yearLabel: 'jaar',
  quarterLabel: 'kwartaal',
  monthLabel: 'maand',
  weekLabel: 'week',
  dayLabel: 'dag',
  hourLabel: 'uur',
  minuteLabel: 'minuut',
  secondLabel: 'sekonde',
  dayPeriodLabel: 'vm./nm.',
  empty: 'Leeg',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Kies datum',
  chooseDateTime: 'Kies datum en tyd',
  clear: 'Vee uit',
  close: 'Maak toe',
  time: 'Tyd',
  timeList: 'Tye',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of vroeër.',
  unavailable: 'Hierdie datum is nie beskikbaar nie.',
  now: 'Nou',
  apply: 'Pas toe',
  cancel: 'Kanselleer',
  presets: 'Voorafgestelde keuses',
  removeDate: 'Verwyder {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Kies datumreeks',
  startDate: 'Begindatum',
  endDate: 'Einddatum',
  startTime: 'Begintyd',
  endTime: 'Eindtyd',
  presets: 'Voorafgestelde keuses',
  apply: 'Pas toe',
  cancel: 'Kanselleer',
  clear: 'Vee uit',
  selectedDays: { one: '{count} dag', other: '{count} dae' },
  noRange: 'Geen reeks gekies nie',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of vroeër.',
  tooShort: { one: 'Kies minstens {min} dag.', other: 'Kies minstens {min} dae.' },
  tooLong: { one: 'Kies hoogstens {max} dag.', other: 'Kies hoogstens {max} dae.' },
  reversed: 'Die einddatum is voor die begindatum.',
  unavailable: 'Die reeks sluit ’n datum in wat nie beskikbaar is nie.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Kies tyd',
  clear: 'Vee uit',
  timeList: 'Tye',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of vroeër.',
  unavailable: 'Hierdie tyd is nie beskikbaar nie.',
  now: 'Nou',
  apply: 'Pas toe',
  cancel: 'Kanselleer',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Kies tyd',
  startTime: 'Begintyd',
  endTime: 'Eindtyd',
  apply: 'Pas toe',
  cancel: 'Kanselleer',
  clear: 'Vee uit',
  now: 'Nou',
  presets: 'Voorafgestelde keuses',
  rangeUnderflow: 'Kies {min} of later.',
  rangeOverflow: 'Kies {max} of vroeër.',
  unavailable: 'Hierdie tyd is nie beskikbaar nie.',
});
