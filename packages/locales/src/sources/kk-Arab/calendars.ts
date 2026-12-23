// Kazakh (Arabic script, as written in China) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'الدىڭعى اي',
  nextMonth: 'كەلەسى اي',
  previousYear: 'الدىڭعى جىل',
  nextYear: 'كەلەسى جىل',
  previousDecade: 'الدىڭعى ونجىلدىق',
  nextDecade: 'كەلەسى ونجىلدىق',
  today: 'بۇگىن',
  quarterLabel: '{quarter}-توقسان',
  weekNumber: 'اپتا',
  weekNumberHeader: 'اپتا',
  weekNumberLabel: '{week}-اپتا',
  rangeStartSelected: 'باستالۋ كۇنى تاڭدالدى: {date}',
  rangeEndSelected: 'اياقتالۋ كۇنى تاڭدالدى: {date}',
  selectedRange: '{start} – {end}، {count} كۇن',
});

// Whole words: a row of joined letters would not read as a placeholder.
export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'جىل',
  quarterPlaceholder: '–',
  monthPlaceholder: 'اي',
  weekPlaceholder: '––',
  dayPlaceholder: 'كۇن',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ت د',
  yearLabel: 'جىل',
  quarterLabel: 'توقسان',
  monthLabel: 'اي',
  weekLabel: 'اپتا',
  dayLabel: 'كۇن',
  hourLabel: 'ساعات',
  minuteLabel: 'مينۋت',
  secondLabel: 'سەكۋند',
  dayPeriodLabel: 'تۇسكە دەيىن/تۇستەن كەيىن',
  empty: 'بوس',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'كۇندى تاڭداۋ',
  chooseDateTime: 'كۇن مەن ۋاقىتتى تاڭداۋ',
  clear: 'تازالاۋ',
  close: 'جابۋ',
  time: 'ۋاقىت',
  timeList: 'ۋاقىت ٴتىزىمى',
  rangeUnderflow: '{min} نەمەسە ودان كەيىنگى ٴماندى تاڭداڭىز.',
  rangeOverflow: '{max} نەمەسە ودان بۇرىنعى ٴماندى تاڭداڭىز.',
  unavailable: 'بۇل كۇن قولجەتىمسىز.',
  now: 'قازىر',
  apply: 'قولدانۋ',
  cancel: 'باس تارتۋ',
  presets: 'دايىن وپتسيالار',
  removeDate: 'الىپ تاستاۋ: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'كۇندەر اۋقىمىن تاڭداۋ',
  startDate: 'باستالۋ كۇنى',
  endDate: 'اياقتالۋ كۇنى',
  startTime: 'باستالۋ ۋاقىتى',
  endTime: 'اياقتالۋ ۋاقىتى',
  presets: 'دايىن اۋقىمدار',
  apply: 'قولدانۋ',
  cancel: 'باس تارتۋ',
  clear: 'تازالاۋ',
  selectedDays: '{count} كۇن',
  noRange: 'اۋقىم تاڭدالماعان',
  rangeUnderflow: '{min} نەمەسە ودان كەيىنگى ٴماندى تاڭداڭىز.',
  rangeOverflow: '{max} نەمەسە ودان بۇرىنعى ٴماندى تاڭداڭىز.',
  tooShort: 'كەمىندە {min} كۇن تاڭداڭىز.',
  tooLong: 'ەڭ كوبى {max} كۇن تاڭداڭىز.',
  reversed: 'اياقتالۋ كۇنى باستالۋ كۇنىنەن بۇرىن تۇر.',
  unavailable: 'اۋقىمدا قولجەتىمسىز كۇن بار.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ۋاقىتتى تاڭداۋ',
  clear: 'تازالاۋ',
  timeList: 'ۋاقىت ٴتىزىمى',
  rangeUnderflow: '{min} نەمەسە ودان كەيىنگى ٴماندى تاڭداڭىز.',
  rangeOverflow: '{max} نەمەسە ودان بۇرىنعى ٴماندى تاڭداڭىز.',
  unavailable: 'بۇل ۋاقىت قولجەتىمسىز.',
  now: 'قازىر',
  apply: 'قولدانۋ',
  cancel: 'باس تارتۋ',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ۋاقىتتى تاڭداۋ',
  startTime: 'باستالۋ ۋاقىتى',
  endTime: 'اياقتالۋ ۋاقىتى',
  apply: 'قولدانۋ',
  cancel: 'باس تارتۋ',
  clear: 'تازالاۋ',
  now: 'قازىر',
  presets: 'دايىن اۋقىمدار',
  rangeUnderflow: '{min} نەمەسە ودان كەيىنگى ٴماندى تاڭداڭىز.',
  rangeOverflow: '{max} نەمەسە ودان بۇرىنعى ٴماندى تاڭداڭىز.',
  unavailable: 'بۇل ۋاقىت قولجەتىمسىز.',
});
