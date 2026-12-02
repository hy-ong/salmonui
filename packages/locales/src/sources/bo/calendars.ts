// Standard Tibetan text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ཟླ་བ་སྔ་མ',
  nextMonth: 'ཟླ་བ་རྗེས་མ',
  previousYear: 'ལོ་སྔ་མ',
  nextYear: 'ལོ་རྗེས་མ',
  previousDecade: 'ལོ་བཅུ་སྔ་མ',
  nextDecade: 'ལོ་བཅུ་རྗེས་མ',
  today: 'དེ་རིང',
  weekNumber: 'འཁོར',
  weekNumberHeader: 'གཟའ་འཁོར',
  weekNumberLabel: 'གཟའ་འཁོར་{week}',
  rangeStartSelected: 'འགོ་འཛུགས་ཚེས་གྲངས་བདམས་ཟིན: {date}',
  selectedRange: { other: '{start} – {end}། ཉིན་{count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ལོ',
  monthPlaceholder: 'ཟླ',
  dayPlaceholder: 'ཚེས',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'སྔ་དྲོ',
  yearLabel: 'ལོ',
  monthLabel: 'ཟླ་བ',
  dayLabel: 'ཚེས',
  hourLabel: 'ཆུ་ཚོད',
  minuteLabel: 'སྐར་མ',
  secondLabel: 'སྐར་ཆ',
  dayPeriodLabel: 'སྔ་དྲོ/ཕྱི་དྲོ',
  empty: 'སྟོང་པ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ཚེས་གྲངས་འདེམས',
  chooseDateTime: 'ཚེས་གྲངས་དང་དུས་ཚོད་འདེམས',
  clear: 'གཙང་སེལ',
  close: 'ཁ་རྒྱག',
  time: 'དུས་ཚོད',
  timeList: 'དུས་ཚོད་ཐོ',
  rangeUnderflow: '{min} ཡང་ན་དེའི་རྗེས་ཀྱི་ཚེས་གྲངས་ཤིག་འདེམས་རོགས།',
  rangeOverflow: '{max} ཡང་ན་དེའི་སྔོན་གྱི་ཚེས་གྲངས་ཤིག་འདེམས་རོགས།',
  unavailable: 'ཚེས་གྲངས་འདི་འདེམས་མི་ཐུབ།',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ཚེས་གྲངས་ཀྱི་ཁྱབ་ཁོངས་འདེམས',
  startDate: 'འགོ་འཛུགས་ཚེས་གྲངས',
  endDate: 'མཇུག་སྒྲིལ་ཚེས་གྲངས',
  presets: 'སྔོན་སྒྲིག',
  apply: 'ལག་བསྟར',
  cancel: 'ཕྱིར་འཐེན',
  clear: 'གཙང་སེལ',
  selectedDays: { other: 'ཉིན་{count}' },
  noRange: 'ཁྱབ་ཁོངས་འདེམས་མེད',
  rangeUnderflow: '{min} ཡང་ན་དེའི་རྗེས་ཀྱི་ཚེས་གྲངས་ཤིག་འདེམས་རོགས།',
  rangeOverflow: '{max} ཡང་ན་དེའི་སྔོན་གྱི་ཚེས་གྲངས་ཤིག་འདེམས་རོགས།',
  tooShort: { other: 'ཉུང་མཐར་ཉིན་{min} འདེམས་རོགས།' },
  tooLong: { other: 'མང་མཐར་ཉིན་{max} འདེམས་རོགས།' },
  reversed: 'མཇུག་སྒྲིལ་ཚེས་གྲངས་དེ་འགོ་འཛུགས་ཚེས་གྲངས་ཀྱི་སྔོན་ལ་ཡོད།',
  unavailable: 'ཁྱབ་ཁོངས་ནང་འདེམས་མི་ཐུབ་པའི་ཚེས་གྲངས་ཡོད།',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'དུས་ཚོད་འདེམས',
  clear: 'གཙང་སེལ',
  timeList: 'དུས་ཚོད་ཐོ',
  rangeUnderflow: '{min} ཡང་ན་དེའི་རྗེས་ཀྱི་དུས་ཚོད་ཅིག་འདེམས་རོགས།',
  rangeOverflow: '{max} ཡང་ན་དེའི་སྔོན་གྱི་དུས་ཚོད་ཅིག་འདེམས་རོགས།',
  unavailable: 'དུས་ཚོད་འདི་འདེམས་མི་ཐུབ།',
});
