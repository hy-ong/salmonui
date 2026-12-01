// Maithili text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पछिला मास',
  nextMonth: 'अगिला मास',
  previousYear: 'पछिला वर्ष',
  nextYear: 'अगिला वर्ष',
  previousDecade: 'पछिला दशक',
  nextDecade: 'अगिला दशक',
  today: 'आइ',
  weekNumber: 'सप्ता.',
  weekNumberHeader: 'सप्ताह',
  weekNumberLabel: 'सप्ताह {week}',
  rangeStartSelected: 'आरम्भ तिथि चुनल गेल: {date}',
  selectedRange: '{start} – {end}, {count} दिन',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'वर्ष',
  monthPlaceholder: 'मास',
  dayPlaceholder: 'दिन',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'भोर',
  yearLabel: 'वर्ष',
  monthLabel: 'मास',
  dayLabel: 'दिन',
  hourLabel: 'घण्टा',
  minuteLabel: 'मिनट',
  secondLabel: 'सेकेण्ड',
  dayPeriodLabel: 'भोर/सांझ',
  empty: 'खाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तिथि चुनू',
  chooseDateTime: 'तिथि आ समय चुनू',
  clear: 'साफ करू',
  close: 'बन्न करू',
  time: 'समय',
  timeList: 'समय सूची',
  rangeUnderflow: '{min} वा ओकर बादक तिथि चुनू।',
  rangeOverflow: '{max} वा ओकर पहिनेक तिथि चुनू।',
  unavailable: 'ई तिथि उपलब्ध नहि अछि।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तिथि अवधि चुनू',
  startDate: 'आरम्भ तिथि',
  endDate: 'अन्त तिथि',
  presets: 'पूर्वनिर्धारित',
  apply: 'लागू करू',
  cancel: 'रद्द करू',
  clear: 'साफ करू',
  selectedDays: '{count} दिन',
  noRange: 'कोनो अवधि नहि चुनल गेल अछि',
  rangeUnderflow: '{min} वा ओकर बादक तिथि चुनू।',
  rangeOverflow: '{max} वा ओकर पहिनेक तिथि चुनू।',
  tooShort: 'कम सँ कम {min} दिन चुनू।',
  tooLong: 'बेसी सँ बेसी {max} दिन चुनू।',
  reversed: 'अन्त तिथि आरम्भ तिथि सँ पहिने अछि।',
  unavailable: 'एहि अवधिमे एकटा अनुपलब्ध तिथि अछि।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'समय चुनू',
  clear: 'साफ करू',
  timeList: 'समय सूची',
  rangeUnderflow: '{min} वा ओकर बादक समय चुनू।',
  rangeOverflow: '{max} वा ओकर पहिनेक समय चुनू।',
  unavailable: 'ई समय उपलब्ध नहि अछि।',
});
