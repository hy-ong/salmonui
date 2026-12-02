// Zarma (Zarmaciine) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Handu kaŋ bisa',
  nextMonth: 'Handu kaŋ ga kaa',
  previousYear: 'Jiiri kaŋ bisa',
  nextYear: 'Jiiri kaŋ ga kaa',
  previousDecade: 'Jiiri iway kaŋ bisa',
  nextDecade: 'Jiiri iway kaŋ ga kaa',
  today: 'Hõo',
  weekNumber: 'Heb',
  weekNumberHeader: 'Hebu',
  weekNumberLabel: 'Hebu {week}',
  rangeStartSelected: 'Sintin: {date}',
  selectedRange: '{start} – {end}, zaari: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'jjjj',
  monthPlaceholder: 'hh',
  dayPlaceholder: 'zz',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'Sub',
  yearLabel: 'jiiri',
  monthLabel: 'handu',
  dayLabel: 'zaari',
  hourLabel: 'guuru',
  minuteLabel: 'miniti',
  secondLabel: 'miti',
  dayPeriodLabel: 'Subbaahi/Zaarikay banda',
  empty: 'Koonu',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Zaari suuba',
  chooseDateTime: 'Zaari nda waati suuba',
  clear: 'Tuusu',
  close: 'Daabu',
  time: 'Waati',
  timeList: 'Waatiyaŋ',
  rangeUnderflow: 'Ni ma {min} suuba, wala kaŋ ga kaa a banda.',
  rangeOverflow: 'Ni ma {max} suuba, wala kaŋ jin a.',
  unavailable: 'Zaari woo si no.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Zaariyaŋ suuba',
  startDate: 'Sintin zaari',
  endDate: 'Ban zaari',
  presets: 'Suubayaŋ kaŋ go no',
  apply: 'Dam',
  cancel: 'Naŋ',
  clear: 'Tuusu',
  selectedDays: 'Zaari: {count}',
  noRange: 'Zaari kulu mana suubandi',
  rangeUnderflow: 'Ni ma {min} suuba, wala kaŋ ga kaa a banda.',
  rangeOverflow: 'Ni ma {max} suuba, wala kaŋ jin a.',
  tooShort: 'Zaari kaŋ ga kayna: {min}.',
  tooLong: 'Zaari kaŋ ga beeri: {max}.',
  reversed: 'Ban zaari go sintin zaari jine.',
  unavailable: 'Zaari fo kaŋ si no go zaariyaŋ din ra.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Waati suuba',
  clear: 'Tuusu',
  timeList: 'Waatiyaŋ',
  rangeUnderflow: 'Ni ma {min} suuba, wala kaŋ ga kaa a banda.',
  rangeOverflow: 'Ni ma {max} suuba, wala kaŋ jin a.',
  unavailable: 'Waati woo si no.',
});
