// Rajasthani text of the @salmonui/calendars families (Devanagari, Marwari-based
// standard). Rajasthani has no plural forms in CLDR, so plural texts have
// `other` only, worded so that the number does not change the noun.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पाछलो महीनो',
  nextMonth: 'अगलो महीनो',
  previousYear: 'पाछलो बरस',
  nextYear: 'अगलो बरस',
  previousDecade: 'पाछलो दसक',
  nextDecade: 'अगलो दसक',
  today: 'आज',
  weekNumber: 'ह.',
  weekNumberHeader: 'हफ्तो',
  weekNumberLabel: 'हफ्तो {week}',
  rangeStartSelected: '{date} सरूआत री तारीख रै रूप में चुणीजी',
  selectedRange: { other: '{start} सूं {end} तांई, {count} दिन' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'बबबब',
  monthPlaceholder: 'मम',
  dayPlaceholder: 'दद',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'बरस',
  monthLabel: 'महीनो',
  dayLabel: 'दिन',
  hourLabel: 'घंटो',
  minuteLabel: 'मिनट',
  secondLabel: 'सैकंड',
  dayPeriodLabel: 'AM/PM',
  empty: 'खाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख चुणो',
  chooseDateTime: 'तारीख अर बगत चुणो',
  clear: 'साफ करो',
  close: 'बंद करो',
  time: 'बगत',
  timeList: 'बगत री सूची',
  rangeUnderflow: '{min} या उण सूं पछै रो चुणो।',
  rangeOverflow: '{max} या उण सूं पैलां रो चुणो।',
  unavailable: 'आ तारीख उपलब्ध कोनी।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारीखां रो दायरो चुणो',
  startDate: 'सरूआत री तारीख',
  endDate: 'छेहली तारीख',
  presets: 'पैलां सूं तय विकल्प',
  apply: 'लागू करो',
  cancel: 'रद्द करो',
  clear: 'साफ करो',
  selectedDays: { other: '{count} दिन' },
  noRange: 'कोई दायरो कोनी चुण्यो',
  rangeUnderflow: '{min} या उण सूं पछै रो चुणो।',
  rangeOverflow: '{max} या उण सूं पैलां रो चुणो।',
  tooShort: { other: 'कम सूं कम {min} दिन चुणो।' },
  tooLong: { other: 'बेसी सूं बेसी {max} दिन चुणो।' },
  reversed: 'छेहली तारीख सरूआत री तारीख सूं पैलां है।',
  unavailable: 'इण दायरै में एक तारीख उपलब्ध कोनी।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'बगत चुणो',
  clear: 'साफ करो',
  timeList: 'बगत री सूची',
  rangeUnderflow: '{min} या उण सूं पछै रो चुणो।',
  rangeOverflow: '{max} या उण सूं पैलां रो चुणो।',
  unavailable: 'ओ बगत उपलब्ध कोनी।',
});
