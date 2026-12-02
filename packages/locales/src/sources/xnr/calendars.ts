// Kangri text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पिछला मीन्ना',
  nextMonth: 'अगला मीन्ना',
  previousYear: 'पिछला साल',
  nextYear: 'अगला साल',
  previousDecade: 'पिछले दस साल',
  nextDecade: 'अगले दस साल',
  today: 'अज्ज',
  weekNumber: 'हफ्ता',
  weekNumberHeader: 'हफ्ता',
  weekNumberLabel: 'हफ्ता {week}',
  rangeStartSelected: 'शुरू दी तरीक: {date}',
  selectedRange: { other: '{start} – {end}, ध्याड़े: {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'सससस',
  monthPlaceholder: 'मम',
  dayPlaceholder: 'धध',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR day period of xnr (morning).
  dayPeriodPlaceholder: 'भ्यागा',
  yearLabel: 'साल',
  monthLabel: 'मीन्ना',
  dayLabel: 'ध्याड़ा',
  hourLabel: 'घंटा',
  minuteLabel: 'मिंट',
  secondLabel: 'सकिंट',
  dayPeriodLabel: 'भ्यागा/संजा',
  empty: 'खाल्ली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तरीक चुणा',
  chooseDateTime: 'तरीक कने टैम चुणा',
  clear: 'साफ करा',
  close: 'बंद करा',
  time: 'टैम',
  timeList: 'टैम दी सूची',
  rangeUnderflow: '{min} या तिसते बाद दी तरीक चुणा।',
  rangeOverflow: '{max} या तिसते पैले दी तरीक चुणा।',
  unavailable: 'एह तरीक नीं मिलदी।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तरीकां चुणा',
  startDate: 'शुरू दी तरीक',
  endDate: 'आखरी तरीक',
  presets: 'पैले ते बणियां चोणां',
  apply: 'लागू करा',
  cancel: 'रद्द करा',
  clear: 'साफ करा',
  selectedDays: { other: 'ध्याड़े: {count}' },
  noRange: 'कोई तरीकां नीं चुणियां',
  rangeUnderflow: '{min} या तिसते बाद दी तरीक चुणा।',
  rangeOverflow: '{max} या तिसते पैले दी तरीक चुणा।',
  tooShort: { other: 'घट्टो-घट्ट इतणे ध्याड़े चुणा: {min}।' },
  tooLong: { other: 'बद्धो-बद्ध इतणे ध्याड़े चुणा: {max}।' },
  reversed: 'आखरी तरीक शुरू दी तरीक ते पैले है।',
  unavailable: 'इन्हां तरीकां च इक तरीक नीं मिलदी।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'टैम चुणा',
  clear: 'साफ करा',
  timeList: 'टैम दी सूची',
  rangeUnderflow: '{min} या तिसते बाद दा टैम चुणा।',
  rangeOverflow: '{max} या तिसते पैले दा टैम चुणा।',
  unavailable: 'एह टैम नीं मिलदा।',
});
