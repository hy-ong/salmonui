// Kamba (Kikamba) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mwai wa ĩtina',
  nextMonth: 'Mwai ũkũatĩĩa',
  previousYear: 'Mwaka wa ĩtina',
  nextYear: 'Mwaka ũkũatĩĩa',
  previousDecade: 'Myaka ĩkumi ya ĩtina',
  nextDecade: 'Myaka ĩkumi ĩkũatĩĩa',
  today: 'Ũmũnthĩ',
  weekNumber: 'Kym',
  weekNumberHeader: 'Kyumwa',
  weekNumberLabel: 'Kyumwa {week}',
  rangeStartSelected: '{date}: mũthenya wa kwambĩĩa wasakuwa',
  selectedRange: 'Kuma {start} nginya {end}, mĩthenya: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'mwaka',
  monthPlaceholder: 'mwai',
  dayPlaceholder: 'mũth',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'Ĩyakwakya',
  yearLabel: 'mwaka',
  monthLabel: 'mwai',
  dayLabel: 'mũthenya',
  hourLabel: 'saa',
  minuteLabel: 'ndatĩka',
  secondLabel: 'sekondi',
  dayPeriodLabel: 'Ĩyakwakya/Ĩyawĩoo',
  empty: 'Vai kĩndũ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Sakua mũthenya',
  chooseDateTime: 'Sakua mũthenya na saa',
  clear: 'Theusya',
  close: 'Vinga',
  time: 'Saa',
  timeList: 'Masaa',
  rangeUnderflow: 'Sakua {min} kana ĩtina wa vo.',
  rangeOverflow: 'Sakua {max} kana mbee wa vo.',
  unavailable: 'Mũthenya ũũ ndũtonyeka.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Sakua mĩthenya',
  startDate: 'Mũthenya wa kwambĩĩa',
  endDate: 'Mũthenya wa mũthya',
  presets: 'Masakuo ma mbee',
  apply: 'Tũmĩa',
  cancel: 'Eka',
  clear: 'Theusya',
  selectedDays: 'Mĩthenya: {count}',
  noRange: 'Vai mĩthenya yasakuwa',
  rangeUnderflow: 'Sakua {min} kana ĩtina wa vo.',
  rangeOverflow: 'Sakua {max} kana mbee wa vo.',
  tooShort: 'Sakua mĩthenya {min} kana mbingĩ.',
  tooLong: 'Ndũkasakue mĩthenya mbingĩ kwĩ {max}.',
  reversed: 'Mũthenya wa mũthya wĩ mbee wa mũthenya wa kwambĩĩa.',
  unavailable: 'Mĩthenya ĩĩ nĩ yĩ na mũthenya ũtatonyeka.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Sakua saa',
  clear: 'Theusya',
  timeList: 'Masaa',
  rangeUnderflow: 'Sakua {min} kana ĩtina wa vo.',
  rangeOverflow: 'Sakua {max} kana mbee wa vo.',
  unavailable: 'Saa ĩĩ ndĩtonyeka.',
});
