// Ga text of the @salmonui/calendars families. Plural nouns follow the number
// ("gbii 3"), so an exact one keeps the singular.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Nyɔɔŋ ni tsɔ hiɛ',
  nextMonth: 'Nyɔɔŋ ni nyiɛ sɛɛ',
  previousYear: 'Afi ni tsɔ hiɛ',
  nextYear: 'Afi ni nyiɛ sɛɛ',
  previousDecade: 'Afii nyɔŋma ni tsɔ hiɛ',
  nextDecade: 'Afii nyɔŋma ni nyiɛ sɛɛ',
  today: 'Ŋmɛnɛ',
  weekNumber: 'Ots.',
  weekNumberHeader: 'Otsi',
  weekNumberLabel: 'Otsi {week}',
  rangeStartSelected: 'Ahala {date} akɛ shishijee gbi',
  selectedRange: { '=1': '{start} kɛyashi {end}, gbi {count}', other: '{start} kɛyashi {end}, gbii {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'nn',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'afi',
  monthLabel: 'nyɔɔŋ',
  dayLabel: 'gbi',
  hourLabel: 'ŋmɛlɛŋ',
  minuteLabel: 'miniti',
  secondLabel: 'sekɛnd',
  dayPeriodLabel: 'AM/PM',
  empty: 'Nɔ ko bɛ mli',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Hala gbi',
  chooseDateTime: 'Hala gbi kɛ be',
  clear: 'Jie fɛɛ',
  close: 'Ŋmɛ naa',
  time: 'Be',
  timeList: 'Bei',
  rangeUnderflow: 'Hala {min} loo gbi ni nyiɛ sɛɛ.',
  rangeOverflow: 'Hala {max} loo gbi ni tsɔ hiɛ.',
  unavailable: 'Anyɛŋ ahala gbi nɛɛ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Hala gbii ni yɔɔ teŋ',
  startDate: 'Shishijee gbi',
  endDate: 'Naagbee gbi',
  presets: 'Bei ni asaa momo',
  apply: 'Kɛ tsu nii',
  cancel: 'Kpa',
  clear: 'Jie fɛɛ',
  selectedDays: { '=1': 'Gbi {count}', other: 'Gbii {count}' },
  noRange: 'Ahalaaa gbii ko',
  rangeUnderflow: 'Hala {min} loo gbi ni nyiɛ sɛɛ.',
  rangeOverflow: 'Hala {max} loo gbi ni tsɔ hiɛ.',
  tooShort: 'Hala gbii {min} loo fe nakai.',
  tooLong: 'Okahala gbii ni fa fe {max}.',
  reversed: 'Naagbee gbi lɛ tsɔ shishijee gbi lɛ hiɛ.',
  unavailable: 'Gbi ko ni anyɛŋ ahala yɛ gbii nɛɛ ateŋ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Hala be',
  clear: 'Jie fɛɛ',
  timeList: 'Bei',
  rangeUnderflow: 'Hala {min} loo be ni nyiɛ sɛɛ.',
  rangeOverflow: 'Hala {max} loo be ni tsɔ hiɛ.',
  unavailable: 'Anyɛŋ ahala be nɛɛ.',
});
