// Sinhala text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'පෙර මාසය',
  nextMonth: 'ඊළඟ මාසය',
  previousYear: 'පෙර වසර',
  nextYear: 'ඊළඟ වසර',
  previousDecade: 'පෙර දශකය',
  nextDecade: 'ඊළඟ දශකය',
  today: 'අද',
  quarterLabel: 'කාර්තුව {quarter}',
  weekNumber: 'ස.',
  weekNumberHeader: 'සතිය',
  weekNumberLabel: 'සතිය {week}',
  rangeStartSelected: 'ආරම්භක දිනය ලෙස තෝරා ඇත: {date}',
  rangeEndSelected: 'අවසාන දිනය ලෙස තෝරා ඇත: {date}',
  selectedRange: '{start} සිට {end} දක්වා, දින {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'වවවව',
  quarterPlaceholder: '–',
  monthPlaceholder: 'මාමා',
  weekPlaceholder: '––',
  dayPlaceholder: 'දිදි',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'පෙ.ව.',
  yearLabel: 'වසර',
  quarterLabel: 'කාර්තුව',
  monthLabel: 'මාසය',
  weekLabel: 'සතිය',
  dayLabel: 'දිනය',
  hourLabel: 'පැය',
  minuteLabel: 'මිනිත්තුව',
  secondLabel: 'තත්පරය',
  dayPeriodLabel: 'පෙ.ව./ප.ව.',
  empty: 'හිස්',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'දිනය තෝරන්න',
  chooseDateTime: 'දිනය සහ වේලාව තෝරන්න',
  clear: 'හිස් කරන්න',
  close: 'වසන්න',
  time: 'වේලාව',
  timeList: 'වේලාවන්',
  rangeUnderflow: '{min} හෝ ඊට පසු අගයක් තෝරන්න.',
  rangeOverflow: '{max} හෝ ඊට පෙර අගයක් තෝරන්න.',
  unavailable: 'මෙම දිනය තෝරාගත නොහැක.',
  now: 'දැන්',
  apply: 'යොදන්න',
  cancel: 'අවලංගු කරන්න',
  presets: 'පෙරසැකසුම්',
  removeDate: 'ඉවත් කරන්න: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'දින පරාසය තෝරන්න',
  startDate: 'ආරම්භක දිනය',
  endDate: 'අවසාන දිනය',
  startTime: 'ආරම්භක වේලාව',
  endTime: 'අවසාන වේලාව',
  presets: 'පෙරසැකසුම්',
  apply: 'යොදන්න',
  cancel: 'අවලංගු කරන්න',
  clear: 'හිස් කරන්න',
  selectedDays: 'දින {count}',
  noRange: 'පරාසයක් තෝරා නැත',
  rangeUnderflow: '{min} හෝ ඊට පසු අගයක් තෝරන්න.',
  rangeOverflow: '{max} හෝ ඊට පෙර අගයක් තෝරන්න.',
  tooShort: 'අවම වශයෙන් දින {min} තෝරන්න.',
  tooLong: 'උපරිම වශයෙන් දින {max} තෝරන්න.',
  reversed: 'අවසාන දිනය ආරම්භක දිනයට පෙර වේ.',
  unavailable: 'පරාසය තුළ තෝරාගත නොහැකි දිනයක් ඇත.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'වේලාව තෝරන්න',
  clear: 'හිස් කරන්න',
  timeList: 'වේලාවන්',
  rangeUnderflow: '{min} හෝ ඊට පසු අගයක් තෝරන්න.',
  rangeOverflow: '{max} හෝ ඊට පෙර අගයක් තෝරන්න.',
  unavailable: 'මෙම වේලාව තෝරාගත නොහැක.',
  now: 'දැන්',
  apply: 'යොදන්න',
  cancel: 'අවලංගු කරන්න',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'වේලාව තෝරන්න',
  startTime: 'ආරම්භක වේලාව',
  endTime: 'අවසාන වේලාව',
  apply: 'යොදන්න',
  cancel: 'අවලංගු කරන්න',
  clear: 'හිස් කරන්න',
  now: 'දැන්',
  presets: 'පෙරසැකසුම්',
  rangeUnderflow: '{min} හෝ ඊට පසු අගයක් තෝරන්න.',
  rangeOverflow: '{max} හෝ ඊට පෙර අගයක් තෝරන්න.',
  unavailable: 'මෙම වේලාව තෝරාගත නොහැක.',
});
