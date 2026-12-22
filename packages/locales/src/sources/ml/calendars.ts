// Malayalam text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'മുമ്പത്തെ മാസം',
  nextMonth: 'അടുത്ത മാസം',
  previousYear: 'മുമ്പത്തെ വർഷം',
  nextYear: 'അടുത്ത വർഷം',
  previousDecade: 'മുമ്പത്തെ ദശകം',
  nextDecade: 'അടുത്ത ദശകം',
  today: 'ഇന്ന്',
  quarterLabel: 'പാദം {quarter}',
  weekNumber: 'ആഴ്ച',
  weekNumberHeader: 'ആഴ്ച',
  weekNumberLabel: 'ആഴ്ച {week}',
  rangeStartSelected: 'ആരംഭ തീയതി തിരഞ്ഞെടുത്തു: {date}',
  rangeEndSelected: 'അവസാന തീയതി തിരഞ്ഞെടുത്തു: {date}',
  selectedRange: '{start} മുതൽ {end} വരെ, {count} ദിവസം',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'വർഷം',
  monthPlaceholder: 'മാസം',
  dayPlaceholder: 'ദിവസം',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'വർഷം',
  monthLabel: 'മാസം',
  dayLabel: 'ദിവസം',
  hourLabel: 'മണിക്കൂർ',
  minuteLabel: 'മിനിറ്റ്',
  secondLabel: 'സെക്കൻഡ്',
  dayPeriodLabel: 'AM/PM',
  empty: 'ശൂന്യം',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'തീയതി തിരഞ്ഞെടുക്കുക',
  chooseDateTime: 'തീയതിയും സമയവും തിരഞ്ഞെടുക്കുക',
  clear: 'മായ്ക്കുക',
  close: 'അടയ്ക്കുക',
  time: 'സമയം',
  timeList: 'സമയങ്ങൾ',
  rangeUnderflow: '{min} അല്ലെങ്കിൽ അതിനുശേഷമുള്ളത് തിരഞ്ഞെടുക്കുക.',
  rangeOverflow: '{max} അല്ലെങ്കിൽ അതിനുമുമ്പുള്ളത് തിരഞ്ഞെടുക്കുക.',
  unavailable: 'ഈ തീയതി ലഭ്യമല്ല.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'തീയതി ശ്രേണി തിരഞ്ഞെടുക്കുക',
  startDate: 'ആരംഭ തീയതി',
  endDate: 'അവസാന തീയതി',
  presets: 'മുൻകൂട്ടി നിശ്ചയിച്ചവ',
  apply: 'പ്രയോഗിക്കുക',
  cancel: 'റദ്ദാക്കുക',
  clear: 'മായ്ക്കുക',
  selectedDays: '{count} ദിവസം',
  noRange: 'ശ്രേണിയൊന്നും തിരഞ്ഞെടുത്തിട്ടില്ല',
  rangeUnderflow: '{min} അല്ലെങ്കിൽ അതിനുശേഷമുള്ളത് തിരഞ്ഞെടുക്കുക.',
  rangeOverflow: '{max} അല്ലെങ്കിൽ അതിനുമുമ്പുള്ളത് തിരഞ്ഞെടുക്കുക.',
  tooShort: 'കുറഞ്ഞത് {min} ദിവസം തിരഞ്ഞെടുക്കുക.',
  tooLong: 'പരമാവധി {max} ദിവസം തിരഞ്ഞെടുക്കുക.',
  reversed: 'അവസാന തീയതി ആരംഭ തീയതിക്ക് മുമ്പാണ്.',
  unavailable: 'ഈ ശ്രേണിയിൽ ലഭ്യമല്ലാത്ത ഒരു തീയതിയുണ്ട്.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'സമയം തിരഞ്ഞെടുക്കുക',
  clear: 'മായ്ക്കുക',
  timeList: 'സമയങ്ങൾ',
  rangeUnderflow: '{min} അല്ലെങ്കിൽ അതിനുശേഷമുള്ളത് തിരഞ്ഞെടുക്കുക.',
  rangeOverflow: '{max} അല്ലെങ്കിൽ അതിനുമുമ്പുള്ളത് തിരഞ്ഞെടുക്കുക.',
  unavailable: 'ഈ സമയം ലഭ്യമല്ല.',
});
