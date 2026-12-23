// Assamese text of the @salmonui/calendars families. Nouns do not change
// after a number, so most counted texts are plain strings.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'পূৰ্বৱৰ্তী মাহ',
  nextMonth: 'পৰৱৰ্তী মাহ',
  previousYear: 'পূৰ্বৱৰ্তী বছৰ',
  nextYear: 'পৰৱৰ্তী বছৰ',
  previousDecade: 'পূৰ্বৱৰ্তী দশক',
  nextDecade: 'পৰৱৰ্তী দশক',
  today: 'আজি',
  quarterLabel: 'ত্ৰৈমাসিক {quarter}',
  weekNumber: 'সপ্তাহ',
  weekNumberHeader: 'সপ্তাহ',
  weekNumberLabel: 'সপ্তাহ {week}',
  rangeStartSelected: 'আৰম্ভণিৰ তাৰিখ হিচাপে {date} বাছনি কৰা হ’ল',
  rangeEndSelected: 'সমাপ্তিৰ তাৰিখ হিচাপে {date} বাছনি কৰা হ’ল',
  selectedRange: '{start}ৰ পৰা {end}লৈ, {count} দিন',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'বছৰ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'মাহ',
  weekPlaceholder: '––',
  dayPlaceholder: 'দিন',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'পূৰ্বাহ্ন',
  yearLabel: 'বছৰ',
  quarterLabel: 'ত্ৰৈমাসিক',
  monthLabel: 'মাহ',
  weekLabel: 'সপ্তাহ',
  dayLabel: 'দিন',
  hourLabel: 'ঘণ্টা',
  minuteLabel: 'মিনিট',
  secondLabel: 'ছেকেণ্ড',
  dayPeriodLabel: 'পূৰ্বাহ্ন/অপৰাহ্ন',
  empty: 'খালী',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'তাৰিখ বাছনি কৰক',
  chooseDateTime: 'তাৰিখ আৰু সময় বাছনি কৰক',
  clear: 'খালী কৰক',
  close: 'বন্ধ কৰক',
  time: 'সময়',
  timeList: 'সময়ৰ তালিকা',
  rangeUnderflow: '{min} বা তাৰ পাছৰ তাৰিখ বাছনি কৰক।',
  rangeOverflow: '{max} বা তাৰ আগৰ তাৰিখ বাছনি কৰক।',
  unavailable: 'এই তাৰিখটো উপলব্ধ নহয়।',
  now: 'এতিয়া',
  apply: 'প্ৰয়োগ কৰক',
  cancel: 'বাতিল কৰক',
  presets: 'পূৰ্বনিৰ্ধাৰিত বিকল্প',
  removeDate: 'আঁতৰাওক: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'তাৰিখৰ পৰিসৰ বাছনি কৰক',
  startDate: 'আৰম্ভণিৰ তাৰিখ',
  endDate: 'সমাপ্তিৰ তাৰিখ',
  startTime: 'আৰম্ভণিৰ সময়',
  endTime: 'সমাপ্তিৰ সময়',
  presets: 'পূৰ্বনিৰ্ধাৰিত পৰিসৰ',
  apply: 'প্ৰয়োগ কৰক',
  cancel: 'বাতিল কৰক',
  clear: 'খালী কৰক',
  selectedDays: '{count} দিন',
  noRange: 'কোনো পৰিসৰ বাছনি কৰা হোৱা নাই',
  rangeUnderflow: '{min} বা তাৰ পাছৰ তাৰিখ বাছনি কৰক।',
  rangeOverflow: '{max} বা তাৰ আগৰ তাৰিখ বাছনি কৰক।',
  tooShort: 'অতি কমেও {min} দিন বাছনি কৰক।',
  tooLong: 'সৰ্বাধিক {max} দিন বাছনি কৰক।',
  reversed: 'সমাপ্তিৰ তাৰিখ আৰম্ভণিৰ তাৰিখৰ আগত আছে।',
  unavailable: 'পৰিসৰটোত উপলব্ধ নোহোৱা তাৰিখ আছে।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'সময় বাছনি কৰক',
  clear: 'খালী কৰক',
  timeList: 'সময়ৰ তালিকা',
  rangeUnderflow: '{min} বা তাৰ পাছৰ সময় বাছনি কৰক।',
  rangeOverflow: '{max} বা তাৰ আগৰ সময় বাছনি কৰক।',
  unavailable: 'এই সময়টো উপলব্ধ নহয়।',
  now: 'এতিয়া',
  apply: 'প্ৰয়োগ কৰক',
  cancel: 'বাতিল কৰক',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'সময় বাছনি কৰক',
  startTime: 'আৰম্ভণিৰ সময়',
  endTime: 'সমাপ্তিৰ সময়',
  apply: 'প্ৰয়োগ কৰক',
  cancel: 'বাতিল কৰক',
  clear: 'খালী কৰক',
  now: 'এতিয়া',
  presets: 'পূৰ্বনিৰ্ধাৰিত পৰিসৰ',
  rangeUnderflow: '{min} বা তাৰ পাছৰ সময় বাছনি কৰক।',
  rangeOverflow: '{max} বা তাৰ আগৰ সময় বাছনি কৰক।',
  unavailable: 'এই সময়টো উপলব্ধ নহয়।',
});
