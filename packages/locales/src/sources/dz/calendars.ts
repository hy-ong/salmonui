// Dzongkha (Tibetan script) text of the @salmonui/calendars families.
// Dzongkha has only the plural category other; counted nouns come before
// the number and do not change.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ཟླ་ཝ་ ཧེ་མམ',
  nextMonth: 'ཟླ་ཝ་ ཤུལ་མམ',
  previousYear: 'ལོ་ ཧེ་མམ',
  nextYear: 'ལོ་ ཤུལ་མམ',
  previousDecade: 'ལོ་བཅུ་ ཧེ་མམ',
  nextDecade: 'ལོ་བཅུ་ ཤུལ་མམ',
  today: 'ད་རིས',
  weekNumber: 'བདུན',
  weekNumberHeader: 'བདུན་ཕྲག',
  weekNumberLabel: 'བདུན་ཕྲག་ {week}',
  rangeStartSelected: '{date} འགོ་བཙུགས་ཚེས་གྲངས་ སྦེ་ སེལ་འཐུ་འབད་ཡི།',
  selectedRange: { other: '{start} ལས་ {end} ཚུན་, ཉིནམ་ {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ལོ་ལོ',
  monthPlaceholder: 'ཟླ',
  dayPlaceholder: 'ཚེས',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'སྔ་ཆ',
  yearLabel: 'ལོ',
  monthLabel: 'ཟླ་ཝ',
  dayLabel: 'ཚེས',
  hourLabel: 'ཆུ་ཚོད',
  minuteLabel: 'སྐར་མ',
  secondLabel: 'སྐར་ཆ',
  dayPeriodLabel: 'སྔ་ཆ/ཕྱི་ཆ',
  empty: 'སྟོངམ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ཚེས་གྲངས་ གདམ',
  chooseDateTime: 'ཚེས་གྲངས་དང་ དུས་ཚོད་ གདམ',
  clear: 'བསལ',
  close: 'ཁ་བསྡམས',
  time: 'དུས་ཚོད',
  timeList: 'དུས་ཚོད་ཚུ',
  rangeUnderflow: '{min} ཡང་ན་ དེ་ལས་ ཤུལ་ལས་ཀྱི་ ཚེས་གྲངས་ གདམ་གནང་།',
  rangeOverflow: '{max} ཡང་ན་ དེ་ལས་ ཧེ་མ་ཀྱི་ ཚེས་གྲངས་ གདམ་གནང་།',
  unavailable: 'ཚེས་གྲངས་ འདི་ མི་འཐོབ།',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ཚེས་གྲངས་ཀྱི་ཁྱབ་ཚད་ གདམ',
  startDate: 'འགོ་བཙུགས་ཚེས་གྲངས',
  endDate: 'མཇུག་བསྡུའི་ཚེས་གྲངས',
  presets: 'སྔོན་སྒྲིག',
  apply: 'ལག་ལེན་འཐབ',
  cancel: 'ཆ་མེད་གཏང',
  clear: 'བསལ',
  selectedDays: { other: 'ཉིནམ་ {count}' },
  noRange: 'ཁྱབ་ཚད་ སེལ་འཐུ་ མ་འབད་བས།',
  rangeUnderflow: '{min} ཡང་ན་ དེ་ལས་ ཤུལ་ལས་ཀྱི་ ཚེས་གྲངས་ གདམ་གནང་།',
  rangeOverflow: '{max} ཡང་ན་ དེ་ལས་ ཧེ་མ་ཀྱི་ ཚེས་གྲངས་ གདམ་གནང་།',
  tooShort: { other: 'ཉུང་ཤོས་ ཉིནམ་ {min} གདམ་གནང་།' },
  tooLong: { other: 'མང་ཤོས་ ཉིནམ་ {max} གདམ་གནང་།' },
  reversed: 'མཇུག་བསྡུའི་ཚེས་གྲངས་ འདི་ འགོ་བཙུགས་ཚེས་གྲངས་ལས་ ཧེ་མ་ཨིན་མས།',
  unavailable: 'ཁྱབ་ཚད་ནང་ མི་འཐོབ་པའི་ ཚེས་གྲངས་ ཡོདཔ་ཨིན།',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'དུས་ཚོད་ གདམ',
  clear: 'བསལ',
  timeList: 'དུས་ཚོད་ཚུ',
  rangeUnderflow: '{min} ཡང་ན་ དེ་ལས་ ཤུལ་ལས་ཀྱི་ དུས་ཚོད་ གདམ་གནང་།',
  rangeOverflow: '{max} ཡང་ན་ དེ་ལས་ ཧེ་མ་ཀྱི་ དུས་ཚོད་ གདམ་གནང་།',
  unavailable: 'དུས་ཚོད་ འདི་ མི་འཐོབ།',
});
