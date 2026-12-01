// Kuvi (Latin script) text of the @salmonui/calendars families.
// Date words follow CLDR: barsa (year), lenju (month), vara (week), dina (day), belā (hour, time).
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Purba lenju',
  nextMonth: 'Āgāmī lenju',
  previousYear: 'Purba barsa',
  nextYear: 'Āgāmī barsa',
  previousDecade: 'Purba das barsa',
  nextDecade: 'Āgāmī das barsa',
  today: 'Inju',
  weekNumber: 'Va',
  weekNumberHeader: 'Vara',
  weekNumberLabel: 'Vara {week}',
  rangeStartSelected: 'Ārambha tārikh: {date}',
  selectedRange: '{start} – {end}, {count} dina',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'bbbb',
  monthPlaceholder: 'll',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'am',
  yearLabel: 'barsa',
  monthLabel: 'lenju',
  dayLabel: 'dina',
  hourLabel: 'belā',
  minuteLabel: 'miniṭ',
  secondLabel: 'sekenḍ',
  dayPeriodLabel: 'am/pm',
  empty: 'Khāli',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tārikh bāchhā kimu',
  chooseDateTime: 'Tārikh aḍe belā bāchhā kimu',
  clear: 'Saphā kimu',
  close: 'Band kimu',
  time: 'Belā',
  timeList: 'Belā tālikā',
  rangeUnderflow: 'Nyuntam tārikh: {min}.',
  rangeOverflow: 'Adhikatam tārikh: {max}.',
  unavailable: 'Ī tārikh upalabdha nāi.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tārikh sīmā bāchhā kimu',
  startDate: 'Ārambha tārikh',
  endDate: 'Sesa tārikh',
  presets: 'Bāchhā sīmā',
  apply: 'Lāgu kimu',
  cancel: 'Bātil kimu',
  clear: 'Saphā kimu',
  selectedDays: '{count} dina',
  noRange: 'Sīmā bāchhā nāi',
  rangeUnderflow: 'Nyuntam tārikh: {min}.',
  rangeOverflow: 'Adhikatam tārikh: {max}.',
  tooShort: 'Nyuntam {min} dina bāchhā kimu.',
  tooLong: 'Adhikatam {max} dina bāchhā kimu.',
  reversed: 'Sesa tārikh ārambha tārikh purba.',
  unavailable: 'Sīmā ti tārikh upalabdha nāi.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Belā bāchhā kimu',
  clear: 'Saphā kimu',
  timeList: 'Belā tālikā',
  rangeUnderflow: 'Nyuntam belā: {min}.',
  rangeOverflow: 'Adhikatam belā: {max}.',
  unavailable: 'Ī belā upalabdha nāi.',
});
