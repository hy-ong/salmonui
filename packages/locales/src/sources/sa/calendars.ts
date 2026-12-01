// Sanskrit text of the @salmonui/calendars families. Sanskrit has no CLDR
// plural rules (only "other") but singular, dual and plural nouns, so counts
// read as "-संख्या: N" (the number of ...), which fits every number.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पूर्वमासः',
  nextMonth: 'अग्रिममासः',
  previousYear: 'पूर्ववर्षम्',
  nextYear: 'अग्रिमवर्षम्',
  previousDecade: 'पूर्वदशकम्',
  nextDecade: 'अग्रिमदशकम्',
  today: 'अद्य',
  weekNumber: 'सप्ता.',
  weekNumberHeader: 'सप्ताहः',
  weekNumberLabel: 'सप्ताहः {week}',
  rangeStartSelected: 'आरम्भदिनाङ्कः {date}',
  selectedRange: { other: '{start} – {end}, दिनसंख्या: {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'वववव',
  monthPlaceholder: 'मामा',
  dayPlaceholder: 'दिदि',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // Intl writes the Sanskrit day periods as AM / PM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'वर्षम्',
  monthLabel: 'मासः',
  dayLabel: 'दिनम्',
  hourLabel: 'होरा',
  minuteLabel: 'निमेषः',
  secondLabel: 'क्षणः',
  dayPeriodLabel: 'पूर्वाह्णः/अपराह्णः',
  empty: 'रिक्तम्',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'दिनाङ्कचयनम्',
  chooseDateTime: 'दिनाङ्कसमयचयनम्',
  clear: 'मार्जनम्',
  close: 'पिधानम्',
  time: 'समयः',
  timeList: 'समयाः',
  rangeUnderflow: 'कृपया {min} अथवा ततः परं चीयताम्।',
  rangeOverflow: 'कृपया {max} अथवा ततः पूर्वं चीयताम्।',
  unavailable: 'अयं दिनाङ्क उपलभ्यो नास्ति।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'दिनाङ्कपरिधिचयनम्',
  startDate: 'आरम्भदिनाङ्कः',
  endDate: 'समाप्तिदिनाङ्कः',
  presets: 'पूर्वनिर्धारिताः',
  apply: 'प्रयोगः',
  cancel: 'निरसनम्',
  clear: 'मार्जनम्',
  selectedDays: { other: 'दिनसंख्या: {count}' },
  noRange: 'परिधिर्न चितः',
  rangeUnderflow: 'कृपया {min} अथवा ततः परं चीयताम्।',
  rangeOverflow: 'कृपया {max} अथवा ततः पूर्वं चीयताम्।',
  tooShort: { other: 'दिनसंख्या न्यूनातिन्यूनम् {min} भवेत्।' },
  tooLong: { other: 'दिनसंख्या परमम् {max} भवेत्।' },
  reversed: 'समाप्तिदिनाङ्क आरम्भदिनाङ्कात् पूर्वमस्ति।',
  unavailable: 'अस्मिन् परिधावनुपलभ्यो दिनाङ्कोऽस्ति।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'समयचयनम्',
  clear: 'मार्जनम्',
  timeList: 'समयाः',
  rangeUnderflow: 'कृपया {min} अथवा ततः परं चीयताम्।',
  rangeOverflow: 'कृपया {max} अथवा ततः पूर्वं चीयताम्।',
  unavailable: 'अयं समय उपलभ्यो नास्ति।',
});
