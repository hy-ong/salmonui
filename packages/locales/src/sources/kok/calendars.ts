// Konkani (Devanagari) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'फाटलो म्हयनो',
  nextMonth: 'फुडलो म्हयनो',
  previousYear: 'फाटलें वर्स',
  nextYear: 'फुडलें वर्स',
  previousDecade: 'फाटलें दशक',
  nextDecade: 'फुडलें दशक',
  today: 'आयज',
  quarterLabel: 'त्रै. {quarter}',
  weekNumber: 'सप्त',
  weekNumberHeader: 'सप्तक',
  weekNumberLabel: 'सप्तक {week}',
  rangeStartSelected: 'सुरवातेची तारीख वेंचल्या: {date}',
  rangeEndSelected: 'शेवटाची तारीख वेंचल्या: {date}',
  selectedRange: { one: '{start} ते {end}, {count} दीस', other: '{start} ते {end}, {count} दीस' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'वववव',
  quarterPlaceholder: '–',
  monthPlaceholder: 'मम',
  weekPlaceholder: '––',
  dayPlaceholder: 'दद',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'वर्स',
  quarterLabel: 'त्रैमासीक',
  monthLabel: 'म्हयनो',
  weekLabel: 'सप्तक',
  dayLabel: 'दीस',
  hourLabel: 'वर',
  minuteLabel: 'मिनीट',
  secondLabel: 'सेकंद',
  dayPeriodLabel: 'AM/PM',
  empty: 'रितें',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख वेंचात',
  chooseDateTime: 'तारीख आनी वेळ वेंचात',
  clear: 'पुसात',
  close: 'बंद करात',
  time: 'वेळ',
  timeList: 'वेळांची वळेरी',
  rangeUnderflow: '{min} वा ताचे उपरांतची वेंचणी करात.',
  rangeOverflow: '{max} वा ताचे आदली वेंचणी करात.',
  unavailable: 'ही तारीख उपलब्ध ना.',
  now: 'आतां',
  apply: 'लागू करात',
  cancel: 'रद्द करात',
  presets: 'तयार पर्याय',
  removeDate: 'काडात: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारखांचो पट्टो वेंचात',
  startDate: 'सुरवातेची तारीख',
  endDate: 'शेवटाची तारीख',
  startTime: 'सुरवातेचो वेळ',
  endTime: 'शेवटाचो वेळ',
  presets: 'तयार पर्याय',
  apply: 'लागू करात',
  cancel: 'रद्द करात',
  clear: 'पुसात',
  selectedDays: { one: '{count} दीस', other: '{count} दीस' },
  noRange: 'पट्टो वेंचूंक ना',
  rangeUnderflow: '{min} वा ताचे उपरांतची वेंचणी करात.',
  rangeOverflow: '{max} वा ताचे आदली वेंचणी करात.',
  tooShort: { one: 'उण्यांत उणो {min} दीस वेंचात.', other: 'उण्यांत उणे {min} दीस वेंचात.' },
  tooLong: { one: 'चडांत चड {max} दीस वेंचात.', other: 'चडांत चड {max} दीस वेंचात.' },
  reversed: 'शेवटाची तारीख सुरवातेचे तारखे आदीं आसा.',
  unavailable: 'ह्या पट्ट्यांत उपलब्ध नाशिल्ली तारीख आसा.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'वेळ वेंचात',
  clear: 'पुसात',
  timeList: 'वेळांची वळेरी',
  rangeUnderflow: '{min} वा ताचे उपरांतची वेंचणी करात.',
  rangeOverflow: '{max} वा ताचे आदली वेंचणी करात.',
  unavailable: 'हो वेळ उपलब्ध ना.',
  now: 'आतां',
  apply: 'लागू करात',
  cancel: 'रद्द करात',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'वेळ वेंचात',
  startTime: 'सुरवातेचो वेळ',
  endTime: 'शेवटाचो वेळ',
  apply: 'लागू करात',
  cancel: 'रद्द करात',
  clear: 'पुसात',
  now: 'आतां',
  presets: 'तयार पर्याय',
  rangeUnderflow: '{min} वा ताचे उपरांतची वेंचणी करात.',
  rangeOverflow: '{max} वा ताचे आदली वेंचणी करात.',
  unavailable: 'हो वेळ उपलब्ध ना.',
});
