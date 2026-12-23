// cs text of the @salmonui/calendars families (see ../cs.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Předchozí měsíc',
  nextMonth: 'Další měsíc',
  previousYear: 'Předchozí rok',
  nextYear: 'Další rok',
  previousDecade: 'Předchozí desetiletí',
  nextDecade: 'Další desetiletí',
  today: 'Dnes',
  quarterLabel: '{quarter}. čtvrtletí',
  weekNumber: 'Týd.',
  weekNumberHeader: 'Týden',
  weekNumberLabel: 'Týden {week}',
  rangeStartSelected: 'Vybráno počáteční datum: {date}',
  rangeEndSelected: 'Vybráno koncové datum: {date}',
  selectedRange: {
    one: 'Začátek: {start}, konec: {end}, {count} den',
    few: 'Začátek: {start}, konec: {end}, {count} dny',
    other: 'Začátek: {start}, konec: {end}, {count} dnů',
  },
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
  dayPeriodPlaceholder: 'dop.',
  yearLabel: 'rok',
  quarterLabel: 'čtvrtletí',
  monthLabel: 'měsíc',
  weekLabel: 'týden',
  dayLabel: 'den',
  hourLabel: 'hodina',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'dop./odp.',
  empty: 'Prázdné',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Vybrat datum',
  chooseDateTime: 'Vybrat datum a čas',
  clear: 'Vymazat',
  close: 'Zavřít',
  time: 'Čas',
  timeList: 'Seznam časů',
  rangeUnderflow: 'Nejdřívější dostupné datum: {min}.',
  rangeOverflow: 'Nejpozdější dostupné datum: {max}.',
  unavailable: 'Toto datum není dostupné.',
  now: 'Nyní',
  apply: 'Použít',
  cancel: 'Zrušit',
  presets: 'Předvolby',
  removeDate: 'Odebrat: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vybrat rozsah dat',
  startDate: 'Počáteční datum',
  endDate: 'Koncové datum',
  startTime: 'Počáteční čas',
  endTime: 'Koncový čas',
  presets: 'Předvolby',
  apply: 'Použít',
  cancel: 'Zrušit',
  clear: 'Vymazat',
  selectedDays: { one: '{count} den', few: '{count} dny', other: '{count} dnů' },
  noRange: 'Není vybrán žádný rozsah',
  rangeUnderflow: 'Nejdřívější dostupné datum: {min}.',
  rangeOverflow: 'Nejpozdější dostupné datum: {max}.',
  tooShort: 'Minimální počet dnů: {min}.',
  tooLong: 'Maximální počet dnů: {max}.',
  reversed: 'Koncové datum předchází počátečnímu datu.',
  unavailable: 'Rozsah obsahuje nedostupné datum.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vybrat čas',
  clear: 'Vymazat',
  timeList: 'Seznam časů',
  rangeUnderflow: 'Nejdřívější dostupný čas: {min}.',
  rangeOverflow: 'Nejpozdější dostupný čas: {max}.',
  unavailable: 'Tento čas není dostupný.',
  now: 'Nyní',
  apply: 'Použít',
  cancel: 'Zrušit',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vybrat čas',
  startTime: 'Počáteční čas',
  endTime: 'Koncový čas',
  apply: 'Použít',
  cancel: 'Zrušit',
  clear: 'Vymazat',
  now: 'Nyní',
  presets: 'Předvolby',
  rangeUnderflow: 'Nejdřívější dostupný čas: {min}.',
  rangeOverflow: 'Nejpozdější dostupný čas: {max}.',
  unavailable: 'Tento čas není dostupný.',
});
