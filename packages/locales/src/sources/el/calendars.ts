// Greek (monotonic) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Προηγούμενος μήνας',
  nextMonth: 'Επόμενος μήνας',
  previousYear: 'Προηγούμενο έτος',
  nextYear: 'Επόμενο έτος',
  previousDecade: 'Προηγούμενη δεκαετία',
  nextDecade: 'Επόμενη δεκαετία',
  today: 'Σήμερα',
  quarterLabel: 'Τρ. {quarter}',
  weekNumber: 'Εβδ.',
  weekNumberHeader: 'Εβδομάδα',
  weekNumberLabel: 'Εβδομάδα {week}',
  rangeStartSelected: 'Επιλέχθηκε ημερομηνία έναρξης: {date}',
  rangeEndSelected: 'Επιλέχθηκε ημερομηνία λήξης: {date}',
  selectedRange: { one: '{start} έως {end}, {count} ημέρα', other: '{start} έως {end}, {count} ημέρες' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'εεεε',
  quarterPlaceholder: '–',
  monthPlaceholder: 'μμ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ηη',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'π.μ.',
  yearLabel: 'έτος',
  quarterLabel: 'τρίμηνο',
  monthLabel: 'μήνας',
  weekLabel: 'εβδομάδα',
  dayLabel: 'ημέρα',
  hourLabel: 'ώρα',
  minuteLabel: 'λεπτό',
  secondLabel: 'δευτερόλεπτο',
  dayPeriodLabel: 'π.μ./μ.μ.',
  empty: 'Κενό',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Επιλογή ημερομηνίας',
  chooseDateTime: 'Επιλογή ημερομηνίας και ώρας',
  clear: 'Απαλοιφή',
  close: 'Κλείσιμο',
  time: 'Ώρα',
  timeList: 'Ώρες',
  rangeUnderflow: 'Επιλέξτε {min} ή αργότερα.',
  rangeOverflow: 'Επιλέξτε {max} ή νωρίτερα.',
  unavailable: 'Αυτή η ημερομηνία δεν είναι διαθέσιμη.',
  now: 'Τώρα',
  apply: 'Εφαρμογή',
  cancel: 'Ακύρωση',
  presets: 'Προκαθορισμένες επιλογές',
  removeDate: 'Κατάργηση: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Επιλογή εύρους ημερομηνιών',
  startDate: 'Ημερομηνία έναρξης',
  endDate: 'Ημερομηνία λήξης',
  startTime: 'Ώρα έναρξης',
  endTime: 'Ώρα λήξης',
  presets: 'Προκαθορισμένες επιλογές',
  apply: 'Εφαρμογή',
  cancel: 'Ακύρωση',
  clear: 'Απαλοιφή',
  selectedDays: { one: '{count} ημέρα', other: '{count} ημέρες' },
  noRange: 'Δεν έχει επιλεγεί εύρος',
  rangeUnderflow: 'Επιλέξτε {min} ή αργότερα.',
  rangeOverflow: 'Επιλέξτε {max} ή νωρίτερα.',
  tooShort: { one: 'Επιλέξτε τουλάχιστον {min} ημέρα.', other: 'Επιλέξτε τουλάχιστον {min} ημέρες.' },
  tooLong: { one: 'Επιλέξτε το πολύ {max} ημέρα.', other: 'Επιλέξτε το πολύ {max} ημέρες.' },
  reversed: 'Η ημερομηνία λήξης προηγείται της ημερομηνίας έναρξης.',
  unavailable: 'Το εύρος περιλαμβάνει μη διαθέσιμη ημερομηνία.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Επιλογή ώρας',
  clear: 'Απαλοιφή',
  timeList: 'Ώρες',
  rangeUnderflow: 'Επιλέξτε {min} ή αργότερα.',
  rangeOverflow: 'Επιλέξτε {max} ή νωρίτερα.',
  unavailable: 'Αυτή η ώρα δεν είναι διαθέσιμη.',
  now: 'Τώρα',
  apply: 'Εφαρμογή',
  cancel: 'Ακύρωση',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Επιλογή ώρας',
  startTime: 'Ώρα έναρξης',
  endTime: 'Ώρα λήξης',
  apply: 'Εφαρμογή',
  cancel: 'Ακύρωση',
  clear: 'Απαλοιφή',
  now: 'Τώρα',
  presets: 'Προκαθορισμένες επιλογές',
  rangeUnderflow: 'Επιλέξτε {min} ή αργότερα.',
  rangeOverflow: 'Επιλέξτε {max} ή νωρίτερα.',
  unavailable: 'Αυτή η ώρα δεν είναι διαθέσιμη.',
});
