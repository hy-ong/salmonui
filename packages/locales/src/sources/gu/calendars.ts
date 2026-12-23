// Gujarati text of the @salmonui/calendars families. The plural form "one"
// covers 0 and 1, so it keeps the number.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'પાછલો મહિનો',
  nextMonth: 'આગલો મહિનો',
  previousYear: 'પાછલું વર્ષ',
  nextYear: 'આગલું વર્ષ',
  previousDecade: 'પાછલો દાયકો',
  nextDecade: 'આગલો દાયકો',
  today: 'આજે',
  quarterLabel: 'ત્રિમાસિક {quarter}',
  weekNumber: 'અઠ.',
  weekNumberHeader: 'અઠવાડિયું',
  weekNumberLabel: 'અઠવાડિયું {week}',
  rangeStartSelected: 'શરૂઆતની તારીખ તરીકે {date} પસંદ કરી',
  rangeEndSelected: 'સમાપ્તિની તારીખ તરીકે {date} પસંદ કરી',
  selectedRange: '{start} થી {end}, {count} દિવસ',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'વવવવ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'મમ',
  weekPlaceholder: '––',
  dayPlaceholder: 'દિદિ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'વર્ષ',
  quarterLabel: 'ત્રિમાસિક',
  monthLabel: 'મહિનો',
  weekLabel: 'અઠવાડિયું',
  dayLabel: 'દિવસ',
  hourLabel: 'કલાક',
  minuteLabel: 'મિનિટ',
  secondLabel: 'સેકંડ',
  dayPeriodLabel: 'AM/PM',
  empty: 'ખાલી',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'તારીખ પસંદ કરો',
  chooseDateTime: 'તારીખ અને સમય પસંદ કરો',
  clear: 'સાફ કરો',
  close: 'બંધ કરો',
  time: 'સમય',
  timeList: 'સમયની સૂચિ',
  rangeUnderflow: '{min} અથવા તે પછીનું મૂલ્ય પસંદ કરો.',
  rangeOverflow: '{max} અથવા તે પહેલાંનું મૂલ્ય પસંદ કરો.',
  unavailable: 'આ તારીખ ઉપલબ્ધ નથી.',
  now: 'હમણાં',
  apply: 'લાગુ કરો',
  cancel: 'રદ કરો',
  presets: 'પ્રીસેટ',
  removeDate: 'દૂર કરો: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'તારીખની અવધિ પસંદ કરો',
  startDate: 'શરૂઆતની તારીખ',
  endDate: 'સમાપ્તિની તારીખ',
  startTime: 'શરૂઆતનો સમય',
  endTime: 'સમાપ્તિનો સમય',
  presets: 'પ્રીસેટ',
  apply: 'લાગુ કરો',
  cancel: 'રદ કરો',
  clear: 'સાફ કરો',
  selectedDays: '{count} દિવસ',
  noRange: 'કોઈ અવધિ પસંદ કરી નથી',
  rangeUnderflow: '{min} અથવા તે પછીની તારીખ પસંદ કરો.',
  rangeOverflow: '{max} અથવા તે પહેલાંની તારીખ પસંદ કરો.',
  tooShort: 'ઓછામાં ઓછા {min} દિવસ પસંદ કરો.',
  tooLong: 'વધુમાં વધુ {max} દિવસ પસંદ કરો.',
  reversed: 'સમાપ્તિની તારીખ શરૂઆતની તારીખ પહેલાંની છે.',
  unavailable: 'આ અવધિમાં એવી તારીખ છે જે ઉપલબ્ધ નથી.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'સમય પસંદ કરો',
  clear: 'સાફ કરો',
  timeList: 'સમયની સૂચિ',
  rangeUnderflow: '{min} અથવા તે પછીનો સમય પસંદ કરો.',
  rangeOverflow: '{max} અથવા તે પહેલાંનો સમય પસંદ કરો.',
  unavailable: 'આ સમય ઉપલબ્ધ નથી.',
  now: 'હમણાં',
  apply: 'લાગુ કરો',
  cancel: 'રદ કરો',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'સમય પસંદ કરો',
  startTime: 'શરૂઆતનો સમય',
  endTime: 'સમાપ્તિનો સમય',
  apply: 'લાગુ કરો',
  cancel: 'રદ કરો',
  clear: 'સાફ કરો',
  now: 'હમણાં',
  presets: 'પ્રીસેટ',
  rangeUnderflow: '{min} અથવા તે પછીનો સમય પસંદ કરો.',
  rangeOverflow: '{max} અથવા તે પહેલાંનો સમય પસંદ કરો.',
  unavailable: 'આ સમય ઉપલબ્ધ નથી.',
});
