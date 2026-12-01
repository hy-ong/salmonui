// Kuvi (Devanagari script) text of the @salmonui/calendars families.
// Date words follow CLDR: barsa (year), lenju (month), vara (week), dina (day), belā (hour, time).
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पुर्बा लेञ्जु',
  nextMonth: 'आगामी लेञ्जु',
  previousYear: 'पुर्बा बार्सा',
  nextYear: 'आगामी बार्सा',
  previousDecade: 'पुर्बा दस बार्सा',
  nextDecade: 'आगामी दस बार्सा',
  today: 'इञ्जु',
  weekNumber: 'वा',
  weekNumberHeader: 'वारा',
  weekNumberLabel: 'वारा {week}',
  rangeStartSelected: 'आरंभा तारिख: {date}',
  selectedRange: '{start} – {end}, {count} दिना',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'बबबब',
  monthPlaceholder: 'लल',
  dayPlaceholder: 'दद',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ए एम',
  yearLabel: 'बार्सा',
  monthLabel: 'लेञ्जु',
  dayLabel: 'दिना',
  hourLabel: 'बेला',
  minuteLabel: 'मिनिट',
  secondLabel: 'सेकेन्ड',
  dayPeriodLabel: 'ए-एम/पी-एम',
  empty: 'खालि',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारिख बाछा किमु',
  chooseDateTime: 'तारिख ऑड़े बेला बाछा किमु',
  clear: 'सफा किमु',
  close: 'बंद किमु',
  time: 'बेला',
  timeList: 'बेला तालिका',
  rangeUnderflow: 'न्युंतम तारिख: {min}.',
  rangeOverflow: 'अधिकतम तारिख: {max}.',
  unavailable: 'ई तारिख उपलब्धा नाइ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारिख सीमा बाछा किमु',
  startDate: 'आरंभा तारिख',
  endDate: 'सेसा तारिख',
  presets: 'बाछा सीमा',
  apply: 'लागु किमु',
  cancel: 'बातिल किमु',
  clear: 'सफा किमु',
  selectedDays: '{count} दिना',
  noRange: 'सीमा बाछा नाइ',
  rangeUnderflow: 'न्युंतम तारिख: {min}.',
  rangeOverflow: 'अधिकतम तारिख: {max}.',
  tooShort: 'न्युंतम {min} दिना बाछा किमु.',
  tooLong: 'अधिकतम {max} दिना बाछा किमु.',
  reversed: 'सेसा तारिख आरंभा तारिख पुर्बा.',
  unavailable: 'सीमा ति तारिख उपलब्धा नाइ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'बेला बाछा किमु',
  clear: 'सफा किमु',
  timeList: 'बेला तालिका',
  rangeUnderflow: 'न्युंतम बेला: {min}.',
  rangeOverflow: 'अधिकतम बेला: {max}.',
  unavailable: 'ई बेला उपलब्धा नाइ.',
});
