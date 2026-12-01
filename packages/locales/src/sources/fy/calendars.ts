// West Frisian text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Foarige moanne',
  nextMonth: 'Folgjende moanne',
  previousYear: 'Foarich jier',
  nextYear: 'Folgjend jier',
  previousDecade: 'Foarich desennium',
  nextDecade: 'Folgjend desennium',
  today: 'Hjoed',
  weekNumber: 'Wk',
  weekNumberHeader: 'Wike',
  weekNumberLabel: 'Wike {week}',
  rangeStartSelected: 'Begjindatum: {date}',
  selectedRange: { one: '{start} oant {end}, {count} dei', other: '{start} oant {end}, {count} dagen' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'jjjj',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'jier',
  monthLabel: 'moanne',
  dayLabel: 'dei',
  hourLabel: 'oere',
  minuteLabel: 'minút',
  secondLabel: 'sekonde',
  dayPeriodLabel: 'AM/PM',
  empty: 'Leech',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum kieze',
  chooseDateTime: 'Datum en tiid kieze',
  clear: 'Wiskje',
  close: 'Slute',
  time: 'Tiid',
  timeList: 'Tiden',
  rangeUnderflow: 'Kies {min} of letter.',
  rangeOverflow: 'Kies {max} of earder.',
  unavailable: 'Dizze datum is net beskikber.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Datumberik kieze',
  startDate: 'Begjindatum',
  endDate: 'Eindatum',
  presets: 'Foarynstellingen',
  apply: 'Tapasse',
  cancel: 'Annulearje',
  clear: 'Wiskje',
  selectedDays: { one: '{count} dei', other: '{count} dagen' },
  noRange: 'Gjin berik selektearre',
  rangeUnderflow: 'Kies {min} of letter.',
  rangeOverflow: 'Kies {max} of earder.',
  tooShort: { one: 'Kies minstens {min} dei.', other: 'Kies minstens {min} dagen.' },
  tooLong: { one: 'Kies op syn meast {max} dei.', other: 'Kies op syn meast {max} dagen.' },
  reversed: 'De eindatum leit foar de begjindatum.',
  unavailable: 'It berik befettet in datum dy’t net beskikber is.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tiid kieze',
  clear: 'Wiskje',
  timeList: 'Tiden',
  rangeUnderflow: 'Kies {min} of letter.',
  rangeOverflow: 'Kies {max} of earder.',
  unavailable: 'Dizze tiid is net beskikber.',
});
