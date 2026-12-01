// K'iche' text of the @salmonui/calendars families (ALMG spelling, Guatemala).
// K'iche' has no plural forms in CLDR, so plural texts have `other` only.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: "Ik' xik'ow",
  nextMonth: "Ik' kpetik",
  previousYear: "Junab' xik'ow",
  nextYear: "Junab' kpetik",
  previousDecade: "Lajuj junab' xik'ow",
  nextDecade: "Lajuj junab' kpetik",
  today: "Kamik",
  weekNumber: "Wq",
  weekNumberHeader: "Wuqq'ij",
  weekNumberLabel: "Wuqq'ij {week}",
  rangeStartSelected: "{date} xcha'ik che utikarik",
  selectedRange: { other: "{start} k'a {end}, {count} q'ij" },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: "jjjj",
  monthPlaceholder: "ii",
  dayPlaceholder: "qq",
  hourPlaceholder: "––",
  minutePlaceholder: "––",
  secondPlaceholder: "––",
  dayPeriodPlaceholder: "a. m.",
  yearLabel: "junab'",
  monthLabel: "ik'",
  dayLabel: "q'ij",
  hourLabel: "ramaj",
  minuteLabel: "ch'uti ramaj",
  secondLabel: "segundo",
  dayPeriodLabel: "a. m./p. m.",
  empty: "Tolon",
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: "Chacha' q'ij",
  chooseDateTime: "Chacha' q'ij xuquje' ramaj",
  clear: "Chach'aja'",
  close: "Chatz'apij",
  time: "Ramaj",
  timeList: "Taq ramaj",
  rangeUnderflow: "Chacha' {min} on ri kpe chi rij.",
  rangeOverflow: "Chacha' {max} on ri k'o chuwach.",
  unavailable: "Man kuya' ta we q'ij ri'.",
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: "Chacha' ri taq q'ij",
  startDate: "Nab'e q'ij",
  endDate: "K'isb'al q'ij",
  presets: "Taq cha'oj b'anom chik",
  apply: "Chakojo'",
  cancel: "Chaq'ata'",
  clear: "Chach'aja'",
  selectedDays: { other: "{count} q'ij" },
  noRange: "Maj q'ij cha'om",
  rangeUnderflow: "Chacha' {min} on ri kpe chi rij.",
  rangeOverflow: "Chacha' {max} on ri k'o chuwach.",
  tooShort: { other: "Chacha' {min} q'ij on k'i chik." },
  tooLong: { other: "Chacha' k'a {max} q'ij." },
  reversed: "Ri k'isb'al q'ij k'o chuwach ri nab'e q'ij.",
  unavailable: "K'o jun q'ij chupam ri man kuya' ta.",
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: "Chacha' ramaj",
  clear: "Chach'aja'",
  timeList: "Taq ramaj",
  rangeUnderflow: "Chacha' {min} on ri kpe chi rij.",
  rangeOverflow: "Chacha' {max} on ri k'o chuwach.",
  unavailable: "Man kuya' ta we ramaj ri'.",
});
