// Anii text of the @salmonui/calendars families. "Previous" and "next" agree
// with the noun class, as in the CLDR relative dates (gaja gaboŋoka, aŋɔrɔ afɔlɩ).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Aŋɔrɔ aboŋoka',
  nextMonth: 'Aŋɔrɔ afɔlɩ',
  previousYear: 'Gaja gaboŋoka',
  nextYear: 'Gaja gafɔlɩ',
  previousDecade: 'Bʊja 10 bʊboŋoka',
  nextDecade: 'Bʊja 10 bʊfɔlɩ',
  today: 'Ʊrɔŋ',
  weekNumber: 'Bɔk.',
  weekNumberHeader: 'Bɔkɔɩ',
  weekNumberLabel: 'Bɔkɔɩ {week}',
  rangeStartSelected: 'Ʊsǝbʊ kaʊshilé: {date}',
  selectedRange: '{start} – {end}, ɩshilé {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'gaja',
  monthPlaceholder: 'aŋɔrɔ',
  dayPlaceholder: 'ʊshilé',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: '1ka',
  yearLabel: 'gaja',
  monthLabel: 'aŋɔrɔ',
  dayLabel: 'ʊshilé',
  hourLabel: 'gakɔŋkɔŋɔ̀',
  minuteLabel: 'gʊnaŋa',
  secondLabel: 'gɩpi',
  dayPeriodLabel: 'ʊshilé kaŋkǝlǝ́',
  empty: 'Kǝ ma da na',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tɔɔ ʊshilé',
  chooseDateTime: 'Tɔɔ ʊshilé na gakɔŋkɔŋɔ̀',
  clear: 'Laa',
  close: 'Rǝŋ',
  time: 'Gakɔŋkɔŋɔ̀',
  timeList: 'Gakɔŋkɔŋɔ̀',
  rangeUnderflow: 'Tɔɔ {min} koo ʊshilé afɔlɩ.',
  rangeOverflow: 'Tɔɔ {max} koo ʊshilé aboŋoka.',
  unavailable: 'Ba ma sǝra tɔɔ ʊshilé ŋʊɖe na.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tɔɔ ʊsǝbʊ na gajala',
  startDate: 'Ʊsǝbʊ kaʊshilé',
  endDate: 'Gajala kaʊshilé',
  presets: 'Ajɔkɔ ba kpede',
  apply: 'Lee',
  cancel: 'Pala',
  clear: 'Laa',
  selectedDays: 'Ɩshilé {count}',
  noRange: 'Ba ma tɔɔ ɩshilé na',
  rangeUnderflow: 'Tɔɔ {min} koo ʊshilé afɔlɩ.',
  rangeOverflow: 'Tɔɔ {max} koo ʊshilé aboŋoka.',
  tooShort: 'Ɩshilé kǝ ma faa {min} na.',
  tooLong: 'Ɩshilé kǝ ma wu {max} na.',
  reversed: 'Gajala kaʊshilé da ʊsǝbʊ kaʊshilé kasaʊ.',
  unavailable: 'Ʊshilé ba ma sǝra tɔɔ da ɩshilé ŋɩɖe nɩ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tɔɔ gakɔŋkɔŋɔ̀',
  clear: 'Laa',
  timeList: 'Gakɔŋkɔŋɔ̀',
  rangeUnderflow: 'Tɔɔ {min} koo gakɔŋkɔŋɔ̀ gafɔlɩ.',
  rangeOverflow: 'Tɔɔ {max} koo gakɔŋkɔŋɔ̀ gaboŋoka.',
  unavailable: 'Ba ma sǝra tɔɔ gakɔŋkɔŋɔ̀ ŋgaɖe na.',
});
