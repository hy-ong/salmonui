// Sindhi (Devanagari script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पोयों महीनो',
  nextMonth: 'अॻियों महीनो',
  previousYear: 'पोयों सालु',
  nextYear: 'अॻियों सालु',
  previousDecade: 'पोयों ॾहाको',
  nextDecade: 'अॻियों ॾहाको',
  today: 'अॼु',
  weekNumber: 'हफ़्तो',
  weekNumberHeader: 'हफ़्तो',
  weekNumberLabel: 'हफ़्तो {week}',
  rangeStartSelected: 'शुरुआत जी तारीख़ चूंडी वेई: {date}',
  selectedRange: { one: '{start} – {end}, {count} ॾींहुं', other: '{start} – {end}, {count} ॾींहं' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'सससस',
  monthPlaceholder: 'मम',
  dayPlaceholder: 'ॾॾ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // Intl writes the day periods of Sindhi in Devanagari as AM and PM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'सालु',
  monthLabel: 'महीनो',
  dayLabel: 'ॾींहुं',
  hourLabel: 'कलाकु',
  minuteLabel: 'मिनटु',
  secondLabel: 'सेकंडु',
  dayPeriodLabel: 'AM/PM',
  empty: 'ख़ाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख़ चूंडियो',
  chooseDateTime: 'तारीख़ ऐं वक़्तु चूंडियो',
  clear: 'साफ़ करियो',
  close: 'बंद करियो',
  time: 'वक़्तु',
  timeList: 'वक़्तनि जी फ़िहरिस्त',
  rangeUnderflow: '{min} या उन खां पोइ जी तारीख़ चूंडियो.',
  rangeOverflow: '{max} या उन खां अॻु जी तारीख़ चूंडियो.',
  unavailable: 'हीअ तारीख़ चूंडी न थी सघिजे.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारीख़नि जो अरसो चूंडियो',
  startDate: 'शुरुआत जी तारीख़',
  endDate: 'पॼाणी जी तारीख़',
  presets: 'तयार थियल अरसा',
  apply: 'लाॻू करियो',
  cancel: 'रद करियो',
  clear: 'साफ़ करियो',
  selectedDays: { one: '{count} ॾींहुं', other: '{count} ॾींहं' },
  noRange: 'कोबि अरसो चूंडियल नाहे',
  rangeUnderflow: '{min} या उन खां पोइ जी तारीख़ चूंडियो.',
  rangeOverflow: '{max} या उन खां अॻु जी तारीख़ चूंडियो.',
  tooShort: 'घटि में घटि {min} ॾींहं चूंडियो.',
  tooLong: 'वधि में वधि {max} ॾींहं चूंडियो.',
  reversed: 'पॼाणी जी तारीख़ शुरुआत जी तारीख़ खां अॻु आहे.',
  unavailable: 'हिन अरसे में अहिड़ी तारीख़ शामिल आहे जेका चूंडी न थी सघिजे.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'वक़्तु चूंडियो',
  clear: 'साफ़ करियो',
  timeList: 'वक़्तनि जी फ़िहरिस्त',
  rangeUnderflow: '{min} या उन खां पोइ जो वक़्तु चूंडियो.',
  rangeOverflow: '{max} या उन खां अॻु जो वक़्तु चूंडियो.',
  unavailable: 'हीउ वक़्तु चूंडे न थो सघिजे.',
});
