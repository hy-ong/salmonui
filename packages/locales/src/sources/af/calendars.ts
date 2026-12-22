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
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'vm.',
  yearLabel: 'jaar',
  monthLabel: 'maand',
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
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Kies datumreeks',
  startDate: 'Begindatum',
  endDate: 'Einddatum',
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
});
