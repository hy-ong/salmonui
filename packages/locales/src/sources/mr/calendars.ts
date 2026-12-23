// Marathi text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'मागील महिना',
  nextMonth: 'पुढील महिना',
  previousYear: 'मागील वर्ष',
  nextYear: 'पुढील वर्ष',
  previousDecade: 'मागील दशक',
  nextDecade: 'पुढील दशक',
  today: 'आज',
  quarterLabel: 'ति{quarter}',
  weekNumber: 'आ.',
  weekNumberHeader: 'आठवडा',
  weekNumberLabel: 'आठवडा {week}',
  rangeStartSelected: 'निवडलेली सुरुवातीची तारीख: {date}',
  rangeEndSelected: 'निवडलेली शेवटची तारीख: {date}',
  selectedRange: '{start} ते {end}, {count} दिवस',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'वर्ष',
  quarterPlaceholder: '–',
  monthPlaceholder: 'महिना',
  weekPlaceholder: '––',
  dayPlaceholder: 'दिवस',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // The day periods of `Intl` in Marathi are "AM" and "PM".
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'वर्ष',
  quarterLabel: 'तिमाही',
  monthLabel: 'महिना',
  weekLabel: 'आठवडा',
  dayLabel: 'दिवस',
  hourLabel: 'तास',
  minuteLabel: 'मिनिट',
  secondLabel: 'सेकंद',
  dayPeriodLabel: 'AM/PM',
  empty: 'रिकामे',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख निवडा',
  chooseDateTime: 'तारीख आणि वेळ निवडा',
  clear: 'साफ करा',
  close: 'बंद करा',
  time: 'वेळ',
  timeList: 'वेळांची सूची',
  rangeUnderflow: '{min} किंवा त्यानंतरचे मूल्य निवडा.',
  rangeOverflow: '{max} किंवा त्यापूर्वीचे मूल्य निवडा.',
  unavailable: 'ही तारीख उपलब्ध नाही.',
  now: 'आत्ता',
  apply: 'लागू करा',
  cancel: 'रद्द करा',
  presets: 'पूर्वनिर्धारित पर्याय',
  removeDate: 'काढून टाका: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारखांची श्रेणी निवडा',
  startDate: 'सुरुवातीची तारीख',
  endDate: 'शेवटची तारीख',
  startTime: 'सुरुवातीची वेळ',
  endTime: 'समाप्तीची वेळ',
  presets: 'पूर्वनिर्धारित श्रेणी',
  apply: 'लागू करा',
  cancel: 'रद्द करा',
  clear: 'साफ करा',
  selectedDays: '{count} दिवस',
  noRange: 'कोणतीही श्रेणी निवडलेली नाही',
  rangeUnderflow: '{min} किंवा त्यानंतरची तारीख निवडा.',
  rangeOverflow: '{max} किंवा त्यापूर्वीची तारीख निवडा.',
  tooShort: 'किमान {min} दिवस निवडा.',
  tooLong: 'कमाल {max} दिवस निवडा.',
  reversed: 'शेवटची तारीख सुरुवातीच्या तारखेपूर्वीची आहे.',
  unavailable: 'या श्रेणीमध्ये उपलब्ध नसलेली तारीख आहे.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'वेळ निवडा',
  clear: 'साफ करा',
  timeList: 'वेळांची सूची',
  rangeUnderflow: '{min} किंवा त्यानंतरची वेळ निवडा.',
  rangeOverflow: '{max} किंवा त्यापूर्वीची वेळ निवडा.',
  unavailable: 'ही वेळ उपलब्ध नाही.',
  now: 'आत्ता',
  apply: 'लागू करा',
  cancel: 'रद्द करा',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'वेळ निवडा',
  startTime: 'सुरुवातीची वेळ',
  endTime: 'समाप्तीची वेळ',
  apply: 'लागू करा',
  cancel: 'रद्द करा',
  clear: 'साफ करा',
  now: 'आत्ता',
  presets: 'पूर्वनिर्धारित श्रेणी',
  rangeUnderflow: '{min} किंवा त्यानंतरची वेळ निवडा.',
  rangeOverflow: '{max} किंवा त्यापूर्वीची वेळ निवडा.',
  unavailable: 'ही वेळ उपलब्ध नाही.',
});
