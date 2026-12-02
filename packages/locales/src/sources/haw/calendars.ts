// Hawaiian text of the @salmonui/calendars families. Hawaiian nouns do not
// change for the plural, so the forms differ only where English does.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mahina ma mua',
  nextMonth: 'Mahina ma hope',
  previousYear: 'Makahiki ma mua',
  nextYear: 'Makahiki ma hope',
  previousDecade: 'ʻUmi makahiki ma mua',
  nextDecade: 'ʻUmi makahiki ma hope',
  today: 'Kēia lā',
  weekNumber: 'Pl',
  weekNumberHeader: 'Pule',
  weekNumberLabel: 'Pule {week}',
  rangeStartSelected: 'Ua koho ʻia ʻo {date} i lā hoʻomaka',
  selectedRange: { one: '{start} a hiki i {end}, {count} lā', other: '{start} a hiki i {end}, {count} lā' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'mmmm',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'll',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'makahiki',
  monthLabel: 'mahina',
  dayLabel: 'lā',
  hourLabel: 'hola',
  minuteLabel: 'minuke',
  secondLabel: 'kekona',
  dayPeriodLabel: 'AM/PM',
  empty: 'Hakahaka',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Koho i ka lā',
  chooseDateTime: 'Koho i ka lā a me ka manawa',
  clear: 'Hoʻohakahaka',
  close: 'Pani',
  time: 'Manawa',
  timeList: 'Nā manawa',
  rangeUnderflow: 'E koho iā {min} a i ʻole ma hope.',
  rangeOverflow: 'E koho iā {max} a i ʻole ma mua.',
  unavailable: 'ʻAʻole hiki ke koho i kēia lā.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Koho i ke kōā lā',
  startDate: 'Lā hoʻomaka',
  endDate: 'Lā pau',
  presets: 'Nā koho mākaukau',
  apply: 'Hoʻohana',
  cancel: 'Hoʻopau',
  clear: 'Hoʻohakahaka',
  selectedDays: { one: '{count} lā', other: '{count} lā' },
  noRange: 'ʻAʻohe kōā lā i koho ʻia',
  rangeUnderflow: 'E koho iā {min} a i ʻole ma hope.',
  rangeOverflow: 'E koho iā {max} a i ʻole ma mua.',
  tooShort: { one: 'E koho i {min} lā ma ka liʻiliʻi loa.', other: 'E koho i {min} lā ma ka liʻiliʻi loa.' },
  tooLong: { one: 'E koho i {max} lā ma ka nui loa.', other: 'E koho i {max} lā ma ka nui loa.' },
  reversed: 'Aia ka lā pau ma mua o ka lā hoʻomaka.',
  unavailable: 'Aia i loko o ke kōā he lā hiki ʻole ke koho ʻia.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Koho i ka manawa',
  clear: 'Hoʻohakahaka',
  timeList: 'Nā manawa',
  rangeUnderflow: 'E koho iā {min} a i ʻole ma hope.',
  rangeOverflow: 'E koho iā {max} a i ʻole ma mua.',
  unavailable: 'ʻAʻole hiki ke koho i kēia manawa.',
});
