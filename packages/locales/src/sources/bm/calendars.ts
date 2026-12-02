// Bambara text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Kalo tɛmɛnen',
  nextMonth: 'Kalo nata',
  previousYear: 'San tɛmɛnen',
  nextYear: 'San nata',
  previousDecade: 'San tan tɛmɛnenw',
  nextDecade: 'San tan nataw',
  today: 'Bi',
  weekNumber: 'Dɔg.',
  weekNumberHeader: 'Dɔgɔkun',
  weekNumberLabel: 'Dɔgɔkun {week}',
  rangeStartSelected: 'Daminɛ don sugandilen: {date}',
  selectedRange: { other: '{start} ka se {end} ma, tile {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  monthPlaceholder: 'kk',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'san',
  monthLabel: 'kalo',
  dayLabel: 'don',
  hourLabel: 'lɛrɛ',
  minuteLabel: 'miniti',
  secondLabel: 'sekondi',
  dayPeriodLabel: 'AM/PM',
  empty: 'Foyi tɛ a la',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Don sugandi',
  chooseDateTime: 'Don ni waati sugandi',
  clear: 'Saniya',
  close: 'Datugu',
  time: 'Waati',
  timeList: 'Waatiw',
  rangeUnderflow: '{min} walima o kɔfɛta sugandi.',
  rangeOverflow: '{max} walima o ɲɛta sugandi.',
  unavailable: 'Nin don tɛ sɔrɔ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Don cɛ sugandi',
  startDate: 'Daminɛ don',
  endDate: 'Laban don',
  presets: 'Labɛnniw',
  apply: 'A waleya',
  cancel: 'Dabila',
  clear: 'Saniya',
  selectedDays: { other: 'tile {count}' },
  noRange: 'Don cɛ si ma sugandi',
  rangeUnderflow: '{min} walima o kɔfɛta sugandi.',
  rangeOverflow: '{max} walima o ɲɛta sugandi.',
  tooShort: { other: 'Tile {min} walima ka tɛmɛ o kan sugandi.' },
  tooLong: { other: 'Tile {max} walima min ka dɔgɔ o ye sugandi.' },
  reversed: 'Laban don bɛ daminɛ don ɲɛ.',
  unavailable: 'Don dɔ bɛ nin don cɛ in na min tɛ sɔrɔ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Waati sugandi',
  clear: 'Saniya',
  timeList: 'Waatiw',
  rangeUnderflow: '{min} walima o kɔfɛta sugandi.',
  rangeOverflow: '{max} walima o ɲɛta sugandi.',
  unavailable: 'Nin waati tɛ sɔrɔ.',
});
