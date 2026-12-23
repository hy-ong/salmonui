// Swahili text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mwezi uliotangulia',
  nextMonth: 'Mwezi unaofuata',
  previousYear: 'Mwaka uliotangulia',
  nextYear: 'Mwaka unaofuata',
  previousDecade: 'Muongo uliotangulia',
  nextDecade: 'Muongo unaofuata',
  today: 'Leo',
  quarterLabel: 'Robo ya {quarter}',
  weekNumber: 'Wiki',
  weekNumberHeader: 'Wiki',
  weekNumberLabel: 'Wiki ya {week}',
  rangeStartSelected: 'Tarehe ya kuanza iliyochaguliwa: {date}',
  rangeEndSelected: 'Tarehe ya mwisho iliyochaguliwa: {date}',
  selectedRange: '{start} hadi {end}, siku {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'mwaka',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mwezi',
  weekPlaceholder: '––',
  dayPlaceholder: 'siku',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'mwaka',
  quarterLabel: 'robo',
  monthLabel: 'mwezi',
  weekLabel: 'wiki',
  dayLabel: 'siku',
  hourLabel: 'saa',
  minuteLabel: 'dakika',
  secondLabel: 'sekunde',
  dayPeriodLabel: 'AM/PM',
  empty: 'Hakuna thamani',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Chagua tarehe',
  chooseDateTime: 'Chagua tarehe na saa',
  clear: 'Safisha',
  close: 'Funga',
  time: 'Saa',
  timeList: 'Orodha ya saa',
  rangeUnderflow: 'Chagua {min} au baadaye.',
  rangeOverflow: 'Chagua {max} au mapema zaidi.',
  unavailable: 'Tarehe hii haipatikani.',
  now: 'Sasa',
  apply: 'Tumia',
  cancel: 'Ghairi',
  presets: 'Vipindi vilivyowekwa tayari',
  removeDate: 'Ondoa {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Chagua kipindi cha tarehe',
  startDate: 'Tarehe ya kuanza',
  endDate: 'Tarehe ya mwisho',
  startTime: 'Wakati wa kuanza',
  endTime: 'Wakati wa mwisho',
  presets: 'Vipindi vilivyowekwa tayari',
  apply: 'Tumia',
  cancel: 'Ghairi',
  clear: 'Safisha',
  selectedDays: 'Siku {count}',
  noRange: 'Hakuna kipindi kilichochaguliwa',
  rangeUnderflow: 'Chagua {min} au baadaye.',
  rangeOverflow: 'Chagua {max} au mapema zaidi.',
  tooShort: 'Chagua angalau siku {min}.',
  tooLong: 'Chagua siku zisizozidi {max}.',
  reversed: 'Tarehe ya mwisho iko kabla ya tarehe ya kuanza.',
  unavailable: 'Kipindi hiki kina tarehe isiyopatikana.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Chagua saa',
  clear: 'Safisha',
  timeList: 'Orodha ya saa',
  rangeUnderflow: 'Chagua {min} au baadaye.',
  rangeOverflow: 'Chagua {max} au mapema zaidi.',
  unavailable: 'Saa hii haipatikani.',
  now: 'Sasa',
  apply: 'Tumia',
  cancel: 'Ghairi',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Chagua saa',
  startTime: 'Wakati wa kuanza',
  endTime: 'Wakati wa mwisho',
  apply: 'Tumia',
  cancel: 'Ghairi',
  clear: 'Safisha',
  now: 'Sasa',
  presets: 'Vipindi vilivyowekwa tayari',
  rangeUnderflow: 'Chagua {min} au baadaye.',
  rangeOverflow: 'Chagua {max} au mapema zaidi.',
  unavailable: 'Saa hii haipatikani.',
});
