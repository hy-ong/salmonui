// Greek (polytonic) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Προηγούμενος μήνας',
  nextMonth: 'Ἑπόμενος μήνας',
  previousYear: 'Προηγούμενο ἔτος',
  nextYear: 'Ἑπόμενο ἔτος',
  previousDecade: 'Προηγούμενη δεκαετία',
  nextDecade: 'Ἑπόμενη δεκαετία',
  today: 'Σήμερα',
  quarterLabel: 'Τρ. {quarter}',
  weekNumber: 'Ἑβδ.',
  weekNumberHeader: 'Ἑβδομάδα',
  weekNumberLabel: 'Ἑβδομάδα {week}',
  rangeStartSelected: 'Ἐπιλέχθηκε ἡμερομηνία ἔναρξης: {date}',
  rangeEndSelected: 'Ἐπιλέχθηκε ἡμερομηνία λήξης: {date}',
  selectedRange: { one: '{start} ἕως {end}, {count} ἡμέρα', other: '{start} ἕως {end}, {count} ἡμέρες' },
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
  yearLabel: 'ἔτος',
  quarterLabel: 'τρίμηνο',
  monthLabel: 'μήνας',
  weekLabel: 'ἑβδομάδα',
  dayLabel: 'ἡμέρα',
  hourLabel: 'ὥρα',
  minuteLabel: 'λεπτό',
  secondLabel: 'δευτερόλεπτο',
  dayPeriodLabel: 'π.μ./μ.μ.',
  empty: 'Κενό',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Ἐπιλογὴ ἡμερομηνίας',
  chooseDateTime: 'Ἐπιλογὴ ἡμερομηνίας καὶ ὥρας',
  clear: 'Ἀπαλοιφή',
  close: 'Κλείσιμο',
  time: 'Ὥρα',
  timeList: 'Ὧρες',
  rangeUnderflow: 'Ἐπιλέξτε {min} ἢ ἀργότερα.',
  rangeOverflow: 'Ἐπιλέξτε {max} ἢ νωρίτερα.',
  unavailable: 'Αὐτὴ ἡ ἡμερομηνία δὲν εἶναι διαθέσιμη.',
  now: 'Τώρα',
  apply: 'Ἐφαρμογή',
  cancel: 'Ἀκύρωση',
  presets: 'Προκαθορισμένες ἐπιλογές',
  removeDate: 'Κατάργηση: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Ἐπιλογὴ εὔρους ἡμερομηνιῶν',
  startDate: 'Ἡμερομηνία ἔναρξης',
  endDate: 'Ἡμερομηνία λήξης',
  startTime: 'Ὥρα ἔναρξης',
  endTime: 'Ὥρα λήξης',
  presets: 'Προκαθορισμένες ἐπιλογές',
  apply: 'Ἐφαρμογή',
  cancel: 'Ἀκύρωση',
  clear: 'Ἀπαλοιφή',
  selectedDays: { one: '{count} ἡμέρα', other: '{count} ἡμέρες' },
  noRange: 'Δὲν ἔχει ἐπιλεγεῖ εὖρος',
  rangeUnderflow: 'Ἐπιλέξτε {min} ἢ ἀργότερα.',
  rangeOverflow: 'Ἐπιλέξτε {max} ἢ νωρίτερα.',
  tooShort: { one: 'Ἐπιλέξτε τουλάχιστον {min} ἡμέρα.', other: 'Ἐπιλέξτε τουλάχιστον {min} ἡμέρες.' },
  tooLong: { one: 'Ἐπιλέξτε τὸ πολὺ {max} ἡμέρα.', other: 'Ἐπιλέξτε τὸ πολὺ {max} ἡμέρες.' },
  reversed: 'Ἡ ἡμερομηνία λήξης προηγεῖται τῆς ἡμερομηνίας ἔναρξης.',
  unavailable: 'Τὸ εὖρος περιλαμβάνει μὴ διαθέσιμη ἡμερομηνία.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Ἐπιλογὴ ὥρας',
  clear: 'Ἀπαλοιφή',
  timeList: 'Ὧρες',
  rangeUnderflow: 'Ἐπιλέξτε {min} ἢ ἀργότερα.',
  rangeOverflow: 'Ἐπιλέξτε {max} ἢ νωρίτερα.',
  unavailable: 'Αὐτὴ ἡ ὥρα δὲν εἶναι διαθέσιμη.',
  now: 'Τώρα',
  apply: 'Ἐφαρμογή',
  cancel: 'Ἀκύρωση',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Ἐπιλογὴ ὥρας',
  startTime: 'Ὥρα ἔναρξης',
  endTime: 'Ὥρα λήξης',
  apply: 'Ἐφαρμογή',
  cancel: 'Ἀκύρωση',
  clear: 'Ἀπαλοιφή',
  now: 'Τώρα',
  presets: 'Προκαθορισμένες ἐπιλογές',
  rangeUnderflow: 'Ἐπιλέξτε {min} ἢ ἀργότερα.',
  rangeOverflow: 'Ἐπιλέξτε {max} ἢ νωρίτερα.',
  unavailable: 'Αὐτὴ ἡ ὥρα δὲν εἶναι διαθέσιμη.',
});
