// Punjabi (Gurmukhi) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ਪਿਛਲਾ ਮਹੀਨਾ',
  nextMonth: 'ਅਗਲਾ ਮਹੀਨਾ',
  previousYear: 'ਪਿਛਲਾ ਸਾਲ',
  nextYear: 'ਅਗਲਾ ਸਾਲ',
  previousDecade: 'ਪਿਛਲਾ ਦਹਾਕਾ',
  nextDecade: 'ਅਗਲਾ ਦਹਾਕਾ',
  today: 'ਅੱਜ',
  quarterLabel: 'ਤਿਮਾਹੀ {quarter}',
  weekNumber: 'ਹਫ਼.',
  weekNumberHeader: 'ਹਫ਼ਤਾ',
  weekNumberLabel: 'ਹਫ਼ਤਾ {week}',
  rangeStartSelected: 'ਸ਼ੁਰੂਆਤੀ ਤਾਰੀਖ ਵਜੋਂ {date} ਚੁਣੀ ਗਈ',
  rangeEndSelected: 'ਅੰਤਿਮ ਤਾਰੀਖ ਵਜੋਂ {date} ਚੁਣੀ ਗਈ',
  selectedRange: '{start} ਤੋਂ {end}, {count} ਦਿਨ',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  // Initial letters of the words for year, month and day.
  yearPlaceholder: 'ਸਸਸਸ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ਮਮ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ਦਦ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ਸਾਲ',
  quarterLabel: 'ਤਿਮਾਹੀ',
  monthLabel: 'ਮਹੀਨਾ',
  weekLabel: 'ਹਫ਼ਤਾ',
  dayLabel: 'ਦਿਨ',
  hourLabel: 'ਘੰਟਾ',
  minuteLabel: 'ਮਿੰਟ',
  secondLabel: 'ਸਕਿੰਟ',
  dayPeriodLabel: 'AM ਜਾਂ PM',
  empty: 'ਖਾਲੀ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ਤਾਰੀਖ ਚੁਣੋ',
  chooseDateTime: 'ਤਾਰੀਖ ਅਤੇ ਸਮਾਂ ਚੁਣੋ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
  close: 'ਬੰਦ ਕਰੋ',
  time: 'ਸਮਾਂ',
  timeList: 'ਸਮੇਂ ਦੀ ਸੂਚੀ',
  rangeUnderflow: '{min} ਜਾਂ ਇਸ ਤੋਂ ਬਾਅਦ ਦੀ ਤਾਰੀਖ ਚੁਣੋ।',
  rangeOverflow: '{max} ਜਾਂ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਤਾਰੀਖ ਚੁਣੋ।',
  unavailable: 'ਇਹ ਤਾਰੀਖ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
  now: 'ਹੁਣ',
  apply: 'ਲਾਗੂ ਕਰੋ',
  cancel: 'ਰੱਦ ਕਰੋ',
  presets: 'ਪਹਿਲਾਂ ਤੋਂ ਤੈਅ ਮਿਆਦਾਂ',
  removeDate: 'ਹਟਾਓ: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ਤਾਰੀਖਾਂ ਦੀ ਮਿਆਦ ਚੁਣੋ',
  startDate: 'ਸ਼ੁਰੂਆਤੀ ਤਾਰੀਖ',
  endDate: 'ਅੰਤਿਮ ਤਾਰੀਖ',
  startTime: 'ਸ਼ੁਰੂਆਤੀ ਸਮਾਂ',
  endTime: 'ਅੰਤਿਮ ਸਮਾਂ',
  presets: 'ਪਹਿਲਾਂ ਤੋਂ ਤੈਅ ਮਿਆਦਾਂ',
  apply: 'ਲਾਗੂ ਕਰੋ',
  cancel: 'ਰੱਦ ਕਰੋ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
  selectedDays: '{count} ਦਿਨ',
  noRange: 'ਕੋਈ ਮਿਆਦ ਨਹੀਂ ਚੁਣੀ ਗਈ',
  rangeUnderflow: '{min} ਜਾਂ ਇਸ ਤੋਂ ਬਾਅਦ ਦੀ ਤਾਰੀਖ ਚੁਣੋ।',
  rangeOverflow: '{max} ਜਾਂ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਤਾਰੀਖ ਚੁਣੋ।',
  tooShort: 'ਘੱਟੋ-ਘੱਟ {min} ਦਿਨ ਚੁਣੋ।',
  tooLong: 'ਵੱਧ ਤੋਂ ਵੱਧ {max} ਦਿਨ ਚੁਣੋ।',
  reversed: 'ਅੰਤਿਮ ਤਾਰੀਖ ਸ਼ੁਰੂਆਤੀ ਤਾਰੀਖ ਤੋਂ ਪਹਿਲਾਂ ਹੈ।',
  unavailable: 'ਇਸ ਮਿਆਦ ਵਿੱਚ ਇੱਕ ਅਜਿਹੀ ਤਾਰੀਖ ਹੈ ਜੋ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ਸਮਾਂ ਚੁਣੋ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
  timeList: 'ਸਮੇਂ ਦੀ ਸੂਚੀ',
  rangeUnderflow: '{min} ਜਾਂ ਇਸ ਤੋਂ ਬਾਅਦ ਦਾ ਸਮਾਂ ਚੁਣੋ।',
  rangeOverflow: '{max} ਜਾਂ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਸਮਾਂ ਚੁਣੋ।',
  unavailable: 'ਇਹ ਸਮਾਂ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
  now: 'ਹੁਣ',
  apply: 'ਲਾਗੂ ਕਰੋ',
  cancel: 'ਰੱਦ ਕਰੋ',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ਸਮਾਂ ਚੁਣੋ',
  startTime: 'ਸ਼ੁਰੂਆਤੀ ਸਮਾਂ',
  endTime: 'ਅੰਤਿਮ ਸਮਾਂ',
  apply: 'ਲਾਗੂ ਕਰੋ',
  cancel: 'ਰੱਦ ਕਰੋ',
  clear: 'ਸਾਫ਼ ਕਰੋ',
  now: 'ਹੁਣ',
  presets: 'ਪਹਿਲਾਂ ਤੋਂ ਤੈਅ ਮਿਆਦਾਂ',
  rangeUnderflow: '{min} ਜਾਂ ਇਸ ਤੋਂ ਬਾਅਦ ਦਾ ਸਮਾਂ ਚੁਣੋ।',
  rangeOverflow: '{max} ਜਾਂ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਸਮਾਂ ਚੁਣੋ।',
  unavailable: 'ਇਹ ਸਮਾਂ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
});
