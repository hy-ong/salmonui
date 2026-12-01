// Haryanvi text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पाछला महीना',
  nextMonth: 'अगला महीना',
  previousYear: 'पाछला साल',
  nextYear: 'अगला साल',
  previousDecade: 'पाछला दसक',
  nextDecade: 'अगला दसक',
  today: 'आज',
  weekNumber: 'हफ्ता',
  weekNumberHeader: 'हफ्ता',
  weekNumberLabel: 'हफ्ता {week}',
  rangeStartSelected: '{date} सुरुआत की तारीख चुणी गई',
  selectedRange: { other: '{start} तै {end} ताहीं, {count} दिन' },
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
  secondLabel: 'सेकंड',
  dayPeriodLabel: 'AM/PM',
  empty: 'खाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख चुणो',
  chooseDateTime: 'तारीख अर टैम चुणो',
  clear: 'साफ करो',
  close: 'बंद करो',
  time: 'टैम',
  timeList: 'टैम की सूची',
  rangeUnderflow: '{min} या उसकै पाच्छै की तारीख चुणो।',
  rangeOverflow: '{max} या उसतै पहल्यां की तारीख चुणो।',
  unavailable: 'या तारीख उपलब्ध कोनी।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारीख का दायरा चुणो',
  startDate: 'सुरुआत की तारीख',
  endDate: 'आखरी तारीख',
  presets: 'पहल्यां तै तय दायरे',
  apply: 'लागू करो',
  cancel: 'रद्द करो',
  clear: 'साफ करो',
  selectedDays: { other: '{count} दिन' },
  noRange: 'कोए दायरा कोनी चुण्या',
  rangeUnderflow: '{min} या उसकै पाच्छै की तारीख चुणो।',
  rangeOverflow: '{max} या उसतै पहल्यां की तारीख चुणो।',
  tooShort: { other: 'कम तै कम {min} दिन चुणो।' },
  tooLong: { other: 'घणे तै घणे {max} दिन चुणो।' },
  reversed: 'आखरी तारीख सुरुआत की तारीख तै पहल्यां सै।',
  unavailable: 'इस दायरे म्ह इसी तारीख सै जो उपलब्ध कोनी।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'टैम चुणो',
  clear: 'साफ करो',
  timeList: 'टैम की सूची',
  rangeUnderflow: '{min} या उसकै पाच्छै का टैम चुणो।',
  rangeOverflow: '{max} या उसतै पहल्यां का टैम चुणो।',
  unavailable: 'यो टैम उपलब्ध कोनी।',
});
