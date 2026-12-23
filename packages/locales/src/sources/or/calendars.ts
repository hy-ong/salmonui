// Odia text of the @salmonui/calendars families. Nouns do not change after a
// number, so counted texts are one string.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ପୂର୍ବ ମାସ',
  nextMonth: 'ପରବର୍ତ୍ତୀ ମାସ',
  previousYear: 'ପୂର୍ବ ବର୍ଷ',
  nextYear: 'ପରବର୍ତ୍ତୀ ବର୍ଷ',
  previousDecade: 'ପୂର୍ବ ଦଶନ୍ଧି',
  nextDecade: 'ପରବର୍ତ୍ତୀ ଦଶନ୍ଧି',
  today: 'ଆଜି',
  quarterLabel: 'ତ୍ରୟମାସ {quarter}',
  weekNumber: 'ସପ୍ତାହ',
  weekNumberHeader: 'ସପ୍ତାହ',
  weekNumberLabel: 'ସପ୍ତାହ {week}',
  rangeStartSelected: 'ଆରମ୍ଭ ତାରିଖ ଭାବେ {date} ବଛାଯାଇଛି',
  rangeEndSelected: 'ଶେଷ ତାରିଖ ଭାବେ {date} ବଛାଯାଇଛି',
  selectedRange: '{start} – {end}, {count} ଦିନ',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ବବବବ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ମମ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ଦଦ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ବର୍ଷ',
  quarterLabel: 'ତ୍ରୟମାସ',
  monthLabel: 'ମାସ',
  weekLabel: 'ସପ୍ତାହ',
  dayLabel: 'ଦିନ',
  hourLabel: 'ଘଣ୍ଟା',
  minuteLabel: 'ମିନିଟ୍',
  secondLabel: 'ସେକେଣ୍ଡ୍',
  dayPeriodLabel: 'AM/PM',
  empty: 'ଖାଲି',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ତାରିଖ ବାଛନ୍ତୁ',
  chooseDateTime: 'ତାରିଖ ଓ ସମୟ ବାଛନ୍ତୁ',
  clear: 'ଖାଲି କରନ୍ତୁ',
  close: 'ବନ୍ଦ କରନ୍ତୁ',
  time: 'ସମୟ',
  timeList: 'ସମୟ ତାଲିକା',
  rangeUnderflow: '{min} କିମ୍ବା ଏହାର ପରବର୍ତ୍ତୀ ତାରିଖ ବାଛନ୍ତୁ।',
  rangeOverflow: '{max} କିମ୍ବା ଏହାର ପୂର୍ବବର୍ତ୍ତୀ ତାରିଖ ବାଛନ୍ତୁ।',
  unavailable: 'ଏହି ତାରିଖ ଉପଲବ୍ଧ ନାହିଁ।',
  now: 'ବର୍ତ୍ତମାନ',
  apply: 'ଲାଗୁ କରନ୍ତୁ',
  cancel: 'ବାତିଲ କରନ୍ତୁ',
  presets: 'ପୂର୍ବନିର୍ଦ୍ଧାରିତ ବିକଳ୍ପ',
  removeDate: 'ହଟାନ୍ତୁ: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ତାରିଖ ପରିସର ବାଛନ୍ତୁ',
  startDate: 'ଆରମ୍ଭ ତାରିଖ',
  endDate: 'ଶେଷ ତାରିଖ',
  startTime: 'ଆରମ୍ଭ ସମୟ',
  endTime: 'ଶେଷ ସମୟ',
  presets: 'ପୂର୍ବନିର୍ଦ୍ଧାରିତ ବିକଳ୍ପ',
  apply: 'ଲାଗୁ କରନ୍ତୁ',
  cancel: 'ବାତିଲ କରନ୍ତୁ',
  clear: 'ଖାଲି କରନ୍ତୁ',
  selectedDays: '{count} ଦିନ',
  noRange: 'କୌଣସି ପରିସର ବଛାଯାଇନାହିଁ',
  rangeUnderflow: '{min} କିମ୍ବା ଏହାର ପରବର୍ତ୍ତୀ ତାରିଖ ବାଛନ୍ତୁ।',
  rangeOverflow: '{max} କିମ୍ବା ଏହାର ପୂର୍ବବର୍ତ୍ତୀ ତାରିଖ ବାଛନ୍ତୁ।',
  tooShort: 'ଅତି କମରେ {min} ଦିନ ବାଛନ୍ତୁ।',
  tooLong: 'ଅତି ବେଶୀରେ {max} ଦିନ ବାଛନ୍ତୁ।',
  reversed: 'ଶେଷ ତାରିଖ ଆରମ୍ଭ ତାରିଖର ପୂର୍ବରୁ ଅଛି।',
  unavailable: 'ଏହି ପରିସରରେ ଉପଲବ୍ଧ ନଥିବା ଏକ ତାରିଖ ଅଛି।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ସମୟ ବାଛନ୍ତୁ',
  clear: 'ଖାଲି କରନ୍ତୁ',
  timeList: 'ସମୟ ତାଲିକା',
  rangeUnderflow: '{min} କିମ୍ବା ଏହାର ପରବର୍ତ୍ତୀ ସମୟ ବାଛନ୍ତୁ।',
  rangeOverflow: '{max} କିମ୍ବା ଏହାର ପୂର୍ବବର୍ତ୍ତୀ ସମୟ ବାଛନ୍ତୁ।',
  unavailable: 'ଏହି ସମୟ ଉପଲବ୍ଧ ନାହିଁ।',
  now: 'ବର୍ତ୍ତମାନ',
  apply: 'ଲାଗୁ କରନ୍ତୁ',
  cancel: 'ବାତିଲ କରନ୍ତୁ',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ସମୟ ବାଛନ୍ତୁ',
  startTime: 'ଆରମ୍ଭ ସମୟ',
  endTime: 'ଶେଷ ସମୟ',
  apply: 'ଲାଗୁ କରନ୍ତୁ',
  cancel: 'ବାତିଲ କରନ୍ତୁ',
  clear: 'ଖାଲି କରନ୍ତୁ',
  now: 'ବର୍ତ୍ତମାନ',
  presets: 'ପୂର୍ବନିର୍ଦ୍ଧାରିତ ବିକଳ୍ପ',
  rangeUnderflow: '{min} କିମ୍ବା ଏହାର ପରବର୍ତ୍ତୀ ସମୟ ବାଛନ୍ତୁ।',
  rangeOverflow: '{max} କିମ୍ବା ଏହାର ପୂର୍ବବର୍ତ୍ତୀ ସମୟ ବାଛନ୍ତୁ।',
  unavailable: 'ଏହି ସମୟ ଉପଲବ୍ଧ ନାହିଁ।',
});
