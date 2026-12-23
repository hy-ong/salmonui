// Slovak text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Predchádzajúci mesiac',
  nextMonth: 'Nasledujúci mesiac',
  previousYear: 'Predchádzajúci rok',
  nextYear: 'Nasledujúci rok',
  previousDecade: 'Predchádzajúce desaťročie',
  nextDecade: 'Nasledujúce desaťročie',
  today: 'Dnes',
  quarterLabel: '{quarter}. štvrťrok',
  weekNumber: 'Týž.',
  weekNumberHeader: 'Týždeň',
  weekNumberLabel: '{week}. týždeň',
  rangeStartSelected: 'Vybraný začiatočný dátum: {date}',
  rangeEndSelected: 'Vybraný koncový dátum: {date}',
  // The dates come in the nominative, so a dash joins them.
  selectedRange: { one: '{start} – {end}, {count} deň', few: '{start} – {end}, {count} dni', other: '{start} – {end}, {count} dní' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'rrrr',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'rok',
  quarterLabel: 'štvrťrok',
  monthLabel: 'mesiac',
  weekLabel: 'týždeň',
  dayLabel: 'deň',
  hourLabel: 'hodina',
  minuteLabel: 'minúta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Nevyplnené',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Vybrať dátum',
  chooseDateTime: 'Vybrať dátum a čas',
  clear: 'Vymazať',
  close: 'Zavrieť',
  time: 'Čas',
  timeList: 'Časy',
  rangeUnderflow: 'Najskoršia povolená hodnota: {min}.',
  rangeOverflow: 'Najneskoršia povolená hodnota: {max}.',
  unavailable: 'Tento dátum nie je k dispozícii.',
  now: 'Teraz',
  apply: 'Použiť',
  cancel: 'Zrušiť',
  presets: 'Predvoľby',
  removeDate: 'Odstrániť: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vybrať rozsah dátumov',
  startDate: 'Začiatočný dátum',
  endDate: 'Koncový dátum',
  startTime: 'Začiatočný čas',
  endTime: 'Koncový čas',
  presets: 'Predvoľby',
  apply: 'Použiť',
  cancel: 'Zrušiť',
  clear: 'Vymazať',
  selectedDays: { one: '{count} deň', few: '{count} dni', other: '{count} dní' },
  noRange: 'Nie je vybraný žiadny rozsah',
  rangeUnderflow: 'Najskoršia povolená hodnota: {min}.',
  rangeOverflow: 'Najneskoršia povolená hodnota: {max}.',
  tooShort: { one: 'Vyberte aspoň {min} deň.', few: 'Vyberte aspoň {min} dni.', other: 'Vyberte aspoň {min} dní.' },
  tooLong: { one: 'Vyberte najviac {max} deň.', few: 'Vyberte najviac {max} dni.', other: 'Vyberte najviac {max} dní.' },
  reversed: 'Koncový dátum je skorší ako začiatočný dátum.',
  unavailable: 'Rozsah obsahuje dátum, ktorý nie je k dispozícii.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vybrať čas',
  clear: 'Vymazať',
  timeList: 'Časy',
  rangeUnderflow: 'Najskoršia povolená hodnota: {min}.',
  rangeOverflow: 'Najneskoršia povolená hodnota: {max}.',
  unavailable: 'Tento čas nie je k dispozícii.',
  now: 'Teraz',
  apply: 'Použiť',
  cancel: 'Zrušiť',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vybrať čas',
  startTime: 'Začiatočný čas',
  endTime: 'Koncový čas',
  apply: 'Použiť',
  cancel: 'Zrušiť',
  clear: 'Vymazať',
  now: 'Teraz',
  presets: 'Predvoľby',
  rangeUnderflow: 'Najskoršia povolená hodnota: {min}.',
  rangeOverflow: 'Najneskoršia povolená hodnota: {max}.',
  unavailable: 'Tento čas nie je k dispozícii.',
});
