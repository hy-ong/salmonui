// Q'eqchi' text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: "Po xnume'",
  nextMonth: 'Jun chik po',
  previousYear: "Chihab' xnume'",
  nextYear: "Jun chik chihab'",
  previousDecade: "Lajeeb' chihab' xnume'",
  nextDecade: "Jun chik lajeeb' chihab'",
  today: 'Anajwan',
  weekNumber: 'Xam',
  weekNumberHeader: 'Xamaan',
  weekNumberLabel: 'Xamaan {week}',
  rangeStartSelected: "Xsik'e' {date} choq' xtiklajik",
  selectedRange: '{start} toj {end}, {count} kutan',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: "chihab'",
  monthPlaceholder: 'po',
  dayPlaceholder: 'kutan',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: "eq'la",
  yearLabel: "chihab'",
  monthLabel: 'po',
  dayLabel: 'kutan',
  hourLabel: 'hoonal',
  minuteLabel: 'minuut',
  secondLabel: 'seguund',
  dayPeriodLabel: "eq'la/ewu",
  empty: "Maak'a'",
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: "Sik' ru li kutan",
  chooseDateTime: "Sik' ru li kutan ut li hoonal",
  clear: "Saqob'resi",
  close: "Tz'apb'",
  time: 'Hoonal',
  timeList: 'Hoonal',
  rangeUnderflow: "Sik' ru {min} malaj chirix.",
  rangeOverflow: "Sik' ru {max} malaj chiru.",
  unavailable: "Ink'a' naru li kutan a'in.",
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: "Sik' ru xtiklajik ut xraqik",
  startDate: 'Xtiklajik',
  endDate: 'Xraqik',
  presets: "Kawresinb'il",
  apply: "K'anjelasi",
  cancel: "Kanab'",
  clear: "Saqob'resi",
  selectedDays: '{count} kutan',
  noRange: "Maak'a' xsik'e'",
  rangeUnderflow: "Sik' ru {min} malaj chirix.",
  rangeOverflow: "Sik' ru {max} malaj chiru.",
  tooShort: "Sik' ru {min} kutan malaj k'iila chik.",
  tooLong: "Sik' ru {max} kutan malaj kach'in chik.",
  reversed: 'Li xraqik wan chiru li xtiklajik.',
  unavailable: "Wan jun kutan ink'a' naru sa' li sik'b'il.",
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: "Sik' ru li hoonal",
  clear: "Saqob'resi",
  timeList: 'Hoonal',
  rangeUnderflow: "Sik' ru {min} malaj chirix.",
  rangeOverflow: "Sik' ru {max} malaj chiru.",
  unavailable: "Ink'a' naru li hoonal a'in.",
});
