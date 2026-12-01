// Bodo text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'आगोलनि दान',
  nextMonth: 'उननि दान',
  previousYear: 'आगोलनि बोसोर',
  nextYear: 'उननि बोसोर',
  previousDecade: 'आगोलनि जिबोसोर',
  nextDecade: 'उननि जिबोसोर',
  today: 'दिनै',
  weekNumber: 'सप्थाह',
  weekNumberHeader: 'सप्थाह',
  weekNumberLabel: 'सप्थाह {week}',
  rangeStartSelected: 'जागायनाय तारिख सायखजाबाय: {date}',
  selectedRange: '{start} – {end}, सान: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'बबबब',
  monthPlaceholder: 'दद',
  dayPlaceholder: 'सस',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'फुं',
  yearLabel: 'बोसोर',
  monthLabel: 'दान',
  dayLabel: 'सान',
  hourLabel: 'घन्टा',
  minuteLabel: 'मिनिट',
  secondLabel: 'सेकेण्ड',
  dayPeriodLabel: 'फुं/बेलासे',
  empty: 'लांदां',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारिख सायख',
  chooseDateTime: 'तारिख आरो सम सायख',
  clear: 'सिखार',
  close: 'बन्द खालाम',
  time: 'सम',
  timeList: 'समफोर',
  rangeUnderflow: 'बे तारिख एबा बेनि उनाव सायख: {min}।',
  rangeOverflow: 'बे तारिख एबा बेनि सिगां सायख: {max}।',
  unavailable: 'बे तारिखआ मोननो हाया।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारिखनि सीमा सायख',
  startDate: 'जागायनाय तारिख',
  endDate: 'जोबनाय तारिख',
  presets: 'सिगांनिफ्राय थिनाय',
  apply: 'बाहाय',
  cancel: 'बातिल खालाम',
  clear: 'सिखार',
  selectedDays: 'सान: {count}',
  noRange: 'जेबो सीमा सायखजायाखै',
  rangeUnderflow: 'बे तारिख एबा बेनि उनाव सायख: {min}।',
  rangeOverflow: 'बे तारिख एबा बेनि सिगां सायख: {max}।',
  tooShort: 'खमसेयावबो {min} सान सायख।',
  tooLong: '{max} सानसिम सायख।',
  reversed: 'जोबनाय तारिखआ जागायनाय तारिखनि सिगां।',
  unavailable: 'बे सीमाआव मोननो हायै तारिख दं।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'सम सायख',
  clear: 'सिखार',
  timeList: 'समफोर',
  rangeUnderflow: 'बे सम एबा बेनि उनाव सायख: {min}।',
  rangeOverflow: 'बे सम एबा बेनि सिगां सायख: {max}।',
  unavailable: 'बे समआ मोननो हाया।',
});
