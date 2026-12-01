// Bhojpuri text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पिछिला महीना',
  nextMonth: 'अगिला महीना',
  previousYear: 'पिछिला साल',
  nextYear: 'अगिला साल',
  previousDecade: 'पिछिला दसक',
  nextDecade: 'अगिला दसक',
  today: 'आज',
  weekNumber: 'हफ्ता',
  weekNumberHeader: 'हफ्ता',
  weekNumberLabel: 'हफ्ता {week}',
  rangeStartSelected: '{date} सुरुआती तारीख के रूप में चुनाइल',
  selectedRange: { one: '{start} से {end} ले, {count} दिन', other: '{start} से {end} ले, {count} दिन' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'सससस',
  monthPlaceholder: 'मम',
  dayPlaceholder: 'दद',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'साल',
  monthLabel: 'महीना',
  dayLabel: 'दिन',
  hourLabel: 'घंटा',
  minuteLabel: 'मिनट',
  secondLabel: 'सेकेंड',
  dayPeriodLabel: 'AM/PM',
  empty: 'खाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख चुनीं',
  chooseDateTime: 'तारीख आ समय चुनीं',
  clear: 'साफ करीं',
  close: 'बंद करीं',
  time: 'समय',
  timeList: 'समय के सूची',
  rangeUnderflow: '{min} भा ओकरा बाद के तारीख चुनीं।',
  rangeOverflow: '{max} भा ओकरा पहिले के तारीख चुनीं।',
  unavailable: 'ई तारीख उपलब्ध नइखे।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारीख के दायरा चुनीं',
  startDate: 'सुरुआती तारीख',
  endDate: 'अंतिम तारीख',
  presets: 'पहिले से तय दायरा',
  apply: 'लागू करीं',
  cancel: 'रद्द करीं',
  clear: 'साफ करीं',
  selectedDays: { one: '{count} दिन', other: '{count} दिन' },
  noRange: 'कवनो दायरा नइखे चुनाइल',
  rangeUnderflow: '{min} भा ओकरा बाद के तारीख चुनीं।',
  rangeOverflow: '{max} भा ओकरा पहिले के तारीख चुनीं।',
  tooShort: { one: 'कम से कम {min} दिन चुनीं।', other: 'कम से कम {min} दिन चुनीं।' },
  tooLong: { one: 'बेसी से बेसी {max} दिन चुनीं।', other: 'बेसी से बेसी {max} दिन चुनीं।' },
  reversed: 'अंतिम तारीख सुरुआती तारीख से पहिले बा।',
  unavailable: 'एह दायरा में अइसन तारीख बा जवन उपलब्ध नइखे।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'समय चुनीं',
  clear: 'साफ करीं',
  timeList: 'समय के सूची',
  rangeUnderflow: '{min} भा ओकरा बाद के समय चुनीं।',
  rangeOverflow: '{max} भा ओकरा पहिले के समय चुनीं।',
  unavailable: 'ई समय उपलब्ध नइखे।',
});
