// Kikuyu (Gĩkũyũ) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mweri ũrĩa ũthirĩte',
  nextMonth: 'Mweri ũrĩa ũrooka',
  previousYear: 'Mwaka ũrĩa ũthirĩte',
  nextYear: 'Mwaka ũrĩa ũrooka',
  previousDecade: 'Mĩaka ikũmi ĩrĩa ĩthirĩte',
  nextDecade: 'Mĩaka ikũmi ĩrĩa ĩrooka',
  today: 'Ũmũthĩ',
  weekNumber: 'Kium.',
  weekNumberHeader: 'Kiumia',
  weekNumberLabel: 'Kiumia {week}',
  rangeStartSelected: 'Kĩambĩrĩria kĩthuurĩtwo: {date}',
  selectedRange: '{start} nginya {end}, mĩthenya: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'mwaka',
  monthPlaceholder: 'mweri',
  dayPlaceholder: 'mũthenya',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'Kiroko',
  yearLabel: 'mwaka',
  monthLabel: 'mweri',
  dayLabel: 'mũthenya',
  hourLabel: 'ithaa',
  minuteLabel: 'ndagĩka',
  secondLabel: 'sekunde',
  dayPeriodLabel: 'Kiroko/Hwaĩ-inĩ',
  empty: 'Hatirĩ kĩndũ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Thuura tarehe',
  chooseDateTime: 'Thuura tarehe na ihinda',
  clear: 'Theria',
  close: 'Hinga',
  time: 'Ihinda',
  timeList: 'Mahinda',
  rangeUnderflow: 'Thuura {min} kana thutha waguo.',
  rangeOverflow: 'Thuura {max} kana mbere yaguo.',
  unavailable: 'Tarehe ĩno ndĩrahoteka.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Thuura tarehe cia kwambĩrĩria na cia kũrĩkia',
  startDate: 'Tarehe ya kwambĩrĩria',
  endDate: 'Tarehe ya kũrĩkia',
  presets: 'Mathuuri marĩa mathondeketwo',
  apply: 'Hũthĩra',
  cancel: 'Tiga',
  clear: 'Theria',
  selectedDays: 'Mĩthenya: {count}',
  noRange: 'Gũtirĩ tarehe ithuurĩtwo',
  rangeUnderflow: 'Thuura {min} kana thutha waguo.',
  rangeOverflow: 'Thuura {max} kana mbere yaguo.',
  tooShort: 'Thuura mĩthenya {min} kana makĩria.',
  tooLong: 'Thuura mĩthenya ĩtakĩrĩte {max}.',
  reversed: 'Tarehe ya kũrĩkia ĩrĩ mbere ya tarehe ya kwambĩrĩria.',
  unavailable: 'Tarehe ici irĩ na tarehe ĩtahotekaga.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Thuura ihinda',
  clear: 'Theria',
  timeList: 'Mahinda',
  rangeUnderflow: 'Thuura {min} kana thutha waguo.',
  rangeOverflow: 'Thuura {max} kana mbere yaguo.',
  unavailable: 'Ihinda rĩrĩ ndĩrahoteka.',
});
