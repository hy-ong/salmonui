// Kuvi (Odia script) text of the @salmonui/calendars families.
// Date words follow CLDR: barsa (year), lenju (month), vara (week), dina (day), belā (hour, time).
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ପୁର୍ବା ଲେଞ୍ଜୁ',
  nextMonth: 'ଆଗାମୀ ଲେଞ୍ଜୁ',
  previousYear: 'ପୁର୍ବା ବାର୍ସା',
  nextYear: 'ଆଗାମୀ ବାର୍ସା',
  previousDecade: 'ପୁର୍ବା ଦସ ବାର୍ସା',
  nextDecade: 'ଆଗାମୀ ଦସ ବାର୍ସା',
  today: 'ଇଞ୍ଜୁ',
  weekNumber: 'ୱା',
  weekNumberHeader: 'ୱାରା',
  weekNumberLabel: 'ୱାରା {week}',
  rangeStartSelected: 'ଆରମ୍ଭା ତାରିଖ: {date}',
  selectedRange: '{start} – {end}, {count} ଦିନା',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ବବବବ',
  monthPlaceholder: 'ଲଲ',
  dayPlaceholder: 'ଦଦ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ଏ ଏମ',
  yearLabel: 'ବାର୍ସା',
  monthLabel: 'ଲେଞ୍ଜୁ',
  dayLabel: 'ଦିନା',
  hourLabel: 'ବେଲା',
  minuteLabel: 'ମିନିଟ',
  secondLabel: 'ସେକେଣ୍ଡ',
  dayPeriodLabel: 'ଏ ଏମ/ପି ଏମ',
  empty: 'ଖାଲି',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ତାରିଖ ବାଛା କିମୁ',
  chooseDateTime: 'ତାରିଖ ଅଡ଼େ ବେଲା ବାଛା କିମୁ',
  clear: 'ସଫା କିମୁ',
  close: 'ବନ୍ଦ କିମୁ',
  time: 'ବେଲା',
  timeList: 'ବେଲା ତାଲିକା',
  rangeUnderflow: 'ନ୍ଯୁନ୍ତମ ତାରିଖ: {min}.',
  rangeOverflow: 'ଅଧିକତମ ତାରିଖ: {max}.',
  unavailable: 'ଈ ତାରିଖ ଉପଲବ୍ଧା ନାଇ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ତାରିଖ ସୀମା ବାଛା କିମୁ',
  startDate: 'ଆରମ୍ଭା ତାରିଖ',
  endDate: 'ସେସା ତାରିଖ',
  presets: 'ବାଛା ସୀମା',
  apply: 'ଲାଗୁ କିମୁ',
  cancel: 'ବାତିଲ କିମୁ',
  clear: 'ସଫା କିମୁ',
  selectedDays: '{count} ଦିନା',
  noRange: 'ସୀମା ବାଛା ନାଇ',
  rangeUnderflow: 'ନ୍ଯୁନ୍ତମ ତାରିଖ: {min}.',
  rangeOverflow: 'ଅଧିକତମ ତାରିଖ: {max}.',
  tooShort: 'ନ୍ଯୁନ୍ତମ {min} ଦିନା ବାଛା କିମୁ.',
  tooLong: 'ଅଧିକତମ {max} ଦିନା ବାଛା କିମୁ.',
  reversed: 'ସେସା ତାରିଖ ଆରମ୍ଭା ତାରିଖ ପୁର୍ବା.',
  unavailable: 'ସୀମା ତି ତାରିଖ ଉପଲବ୍ଧା ନାଇ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ବେଲା ବାଛା କିମୁ',
  clear: 'ସଫା କିମୁ',
  timeList: 'ବେଲା ତାଲିକା',
  rangeUnderflow: 'ନ୍ଯୁନ୍ତମ ବେଲା: {min}.',
  rangeOverflow: 'ଅଧିକତମ ବେଲା: {max}.',
  unavailable: 'ଈ ବେଲା ଉପଲବ୍ଧା ନାଇ.',
});
