// Manx (Gaelg) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mee roie',
  nextMonth: 'Mee ry-heet',
  previousYear: 'Blein roie',
  nextYear: 'Blein ry-heet',
  previousDecade: 'Jeih bleeaney roie',
  nextDecade: 'Jeih bleeaney ry-heet',
  today: 'Jiu',
  weekNumber: 'Sh.',
  weekNumberHeader: 'Shiaghtin',
  weekNumberLabel: 'Shiaghtin {week}',
  rangeStartSelected: 'Laa toshee reiht: {date}',
  selectedRange: '{start} gys {end}, laaghyn: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'bbbb',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'll',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a.m.',
  yearLabel: 'blein',
  monthLabel: 'mee',
  dayLabel: 'laa',
  hourLabel: 'oor',
  minuteLabel: 'minnid',
  secondLabel: 'tullagh',
  dayPeriodLabel: 'a.m./p.m.',
  empty: 'Follym',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Reih laa',
  chooseDateTime: 'Reih laa as traa',
  clear: 'Glenney',
  close: 'Dooney',
  time: 'Traa',
  timeList: 'Traaghyn',
  rangeUnderflow: 'Reih {min} ny ny s’anmey.',
  rangeOverflow: 'Reih {max} ny ny s’leaie.',
  unavailable: 'Cha nel y laa shoh ry-gheddyn.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Reih raue laaghyn',
  startDate: 'Laa toshee',
  endDate: 'Laa jerree',
  presets: 'Reihyn aarloo',
  apply: 'Cur er',
  cancel: 'Cur ass',
  clear: 'Glenney',
  selectedDays: 'Laaghyn: {count}',
  noRange: 'Cha nel raue reiht',
  rangeUnderflow: 'Reih {min} ny ny s’anmey.',
  rangeOverflow: 'Reih {max} ny ny s’leaie.',
  tooShort: 'Reih {min} laa er y chooid sloo.',
  tooLong: 'Reih {max} laa er y chooid smoo.',
  reversed: 'Ta’n laa jerree roish y laa toshee.',
  unavailable: 'Ta laa nagh vel ry-gheddyn ayns y raue.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Reih traa',
  clear: 'Glenney',
  timeList: 'Traaghyn',
  rangeUnderflow: 'Reih {min} ny ny s’anmey.',
  rangeOverflow: 'Reih {max} ny ny s’leaie.',
  unavailable: 'Cha nel y traa shoh ry-gheddyn.',
});
