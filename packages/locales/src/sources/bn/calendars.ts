// Bengali text of the @salmonui/calendars families. The classifier "টি" and
// the nouns after it do not change with the number, so counts need no forms.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'আগের মাস',
  nextMonth: 'পরের মাস',
  previousYear: 'আগের বছর',
  nextYear: 'পরের বছর',
  previousDecade: 'আগের দশক',
  nextDecade: 'পরের দশক',
  today: 'আজ',
  quarterLabel: 'ত্রৈমাসিক {quarter}',
  weekNumber: 'সপ্তাহ',
  weekNumberHeader: 'সপ্তাহ',
  weekNumberLabel: 'সপ্তাহ {week}',
  rangeStartSelected: 'শুরুর তারিখ হিসেবে {date} নির্বাচিত হয়েছে',
  rangeEndSelected: 'শেষের তারিখ হিসেবে {date} নির্বাচিত হয়েছে',
  selectedRange: '{start} থেকে {end}, {count} দিন',
});

// Whole words: the repeated first letters ("দিদি") would read as other words.
export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'বছর',
  quarterPlaceholder: '–',
  monthPlaceholder: 'মাস',
  weekPlaceholder: '––',
  dayPlaceholder: 'দিন',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'বছর',
  quarterLabel: 'ত্রৈমাসিক',
  monthLabel: 'মাস',
  weekLabel: 'সপ্তাহ',
  dayLabel: 'দিন',
  hourLabel: 'ঘণ্টা',
  minuteLabel: 'মিনিট',
  secondLabel: 'সেকেন্ড',
  dayPeriodLabel: 'AM/PM',
  empty: 'খালি',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'তারিখ বেছে নিন',
  chooseDateTime: 'তারিখ ও সময় বেছে নিন',
  clear: 'খালি করুন',
  close: 'বন্ধ করুন',
  time: 'সময়',
  timeList: 'সময়ের তালিকা',
  rangeUnderflow: '{min} বা তার পরের তারিখ বেছে নিন।',
  rangeOverflow: '{max} বা তার আগের তারিখ বেছে নিন।',
  unavailable: 'এই তারিখটি উপলভ্য নয়।',
  now: 'এখন',
  apply: 'প্রয়োগ করুন',
  cancel: 'বাতিল করুন',
  presets: 'পূর্বনির্ধারিত বিকল্প',
  removeDate: '{date} সরান',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'তারিখের পরিসর বেছে নিন',
  startDate: 'শুরুর তারিখ',
  endDate: 'শেষের তারিখ',
  startTime: 'শুরুর সময়',
  endTime: 'শেষের সময়',
  presets: 'পূর্বনির্ধারিত পরিসর',
  apply: 'প্রয়োগ করুন',
  cancel: 'বাতিল করুন',
  clear: 'খালি করুন',
  selectedDays: '{count} দিন',
  noRange: 'কোনো পরিসর নির্বাচিত হয়নি',
  rangeUnderflow: '{min} বা তার পরের তারিখ বেছে নিন।',
  rangeOverflow: '{max} বা তার আগের তারিখ বেছে নিন।',
  tooShort: 'কমপক্ষে {min} দিন বেছে নিন।',
  tooLong: 'সর্বোচ্চ {max} দিন বেছে নিন।',
  reversed: 'শেষের তারিখটি শুরুর তারিখের আগে।',
  unavailable: 'পরিসরটিতে একটি অনুপলভ্য তারিখ রয়েছে।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'সময় বেছে নিন',
  clear: 'খালি করুন',
  timeList: 'সময়ের তালিকা',
  rangeUnderflow: '{min} বা তার পরের সময় বেছে নিন।',
  rangeOverflow: '{max} বা তার আগের সময় বেছে নিন।',
  unavailable: 'এই সময়টি উপলভ্য নয়।',
  now: 'এখন',
  apply: 'প্রয়োগ করুন',
  cancel: 'বাতিল করুন',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'সময় বেছে নিন',
  startTime: 'শুরুর সময়',
  endTime: 'শেষের সময়',
  apply: 'প্রয়োগ করুন',
  cancel: 'বাতিল করুন',
  clear: 'খালি করুন',
  now: 'এখন',
  presets: 'পূর্বনির্ধারিত পরিসর',
  rangeUnderflow: '{min} বা তার পরের সময় বেছে নিন।',
  rangeOverflow: '{max} বা তার আগের সময় বেছে নিন।',
  unavailable: 'এই সময়টি উপলভ্য নয়।',
});
