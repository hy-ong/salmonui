// Maltese text of the @salmonui/calendars families. Maltese counts take the
// plural noun for 0 and 2 to 10 (CLDR `two` and `few`) and the singular for 1
// and from 11 on (`one`, `many`, `other`).
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ix-xahar ta’ qabel',
  nextMonth: 'Ix-xahar li jmiss',
  previousYear: 'Is-sena ta’ qabel',
  nextYear: 'Is-sena li jmiss',
  previousDecade: 'Id-deċennju ta’ qabel',
  nextDecade: 'Id-deċennju li jmiss',
  today: 'Illum',
  weekNumber: 'Ġim',
  weekNumberHeader: 'Ġimgħa',
  weekNumberLabel: 'Ġimgħa {week}',
  rangeStartSelected: 'Data tal-bidu: {date}',
  selectedRange: {
    one: '{start} sa {end}, {count} jum',
    two: '{start} sa {end}, {count} ijiem',
    few: '{start} sa {end}, {count} ijiem',
    many: '{start} sa {end}, {count} jum',
    other: '{start} sa {end}, {count} jum',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  monthPlaceholder: 'xx',
  dayPlaceholder: 'jj',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'sena',
  monthLabel: 'xahar',
  dayLabel: 'jum',
  hourLabel: 'siegħa',
  minuteLabel: 'minuta',
  secondLabel: 'sekonda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vojt',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Agħżel data',
  chooseDateTime: 'Agħżel data u ħin',
  clear: 'Battal',
  close: 'Agħlaq',
  time: 'Ħin',
  timeList: 'Ħinijiet',
  rangeUnderflow: 'Agħżel {min} jew wara.',
  rangeOverflow: 'Agħżel {max} jew qabel.',
  unavailable: 'Din id-data mhijiex disponibbli.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Agħżel firxa ta’ dati',
  startDate: 'Data tal-bidu',
  endDate: 'Data tat-tmiem',
  presets: 'Għażliet lesti',
  apply: 'Applika',
  cancel: 'Ikkanċella',
  clear: 'Battal',
  selectedDays: { one: '{count} jum', two: '{count} ijiem', few: '{count} ijiem', many: '{count} jum', other: '{count} jum' },
  noRange: 'L-ebda firxa magħżula',
  rangeUnderflow: 'Agħżel {min} jew wara.',
  rangeOverflow: 'Agħżel {max} jew qabel.',
  tooShort: {
    one: 'Agħżel mill-inqas {min} jum.',
    two: 'Agħżel mill-inqas {min} ijiem.',
    few: 'Agħżel mill-inqas {min} ijiem.',
    many: 'Agħżel mill-inqas {min} jum.',
    other: 'Agħżel mill-inqas {min} jum.',
  },
  tooLong: {
    one: 'Agħżel l-aktar {max} jum.',
    two: 'Agħżel l-aktar {max} ijiem.',
    few: 'Agħżel l-aktar {max} ijiem.',
    many: 'Agħżel l-aktar {max} jum.',
    other: 'Agħżel l-aktar {max} jum.',
  },
  reversed: 'Id-data tat-tmiem hija qabel id-data tal-bidu.',
  unavailable: 'Il-firxa fiha data li mhijiex disponibbli.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Agħżel il-ħin',
  clear: 'Battal',
  timeList: 'Ħinijiet',
  rangeUnderflow: 'Agħżel {min} jew wara.',
  rangeOverflow: 'Agħżel {max} jew qabel.',
  unavailable: 'Dan il-ħin mhuwiex disponibbli.',
});
