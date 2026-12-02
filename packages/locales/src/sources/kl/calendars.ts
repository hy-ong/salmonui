// Greenlandic (Kalaallisut) text of the @salmonui/calendars families. Counts
// follow the noun ("ullut 5"); dates are written as "label: value".
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Qaammat siuliani',
  nextMonth: 'Qaammat tulleq',
  previousYear: 'Ukioq siuliani',
  nextYear: 'Ukioq tulleq',
  previousDecade: 'Ukiut qulit siuliani',
  nextDecade: 'Ukiut qulit tullii',
  today: 'Ullumi',
  weekNumber: 'Sap. ak.',
  weekNumberHeader: 'Sapaatip akunnera',
  weekNumberLabel: 'Sapaatip akunnera {week}',
  rangeStartSelected: 'Aallartiffik toqqarneqarpoq: {date}',
  selectedRange: { one: '{start} – {end}, ulloq {count}', other: '{start} – {end}, ullut {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'uuuu',
  monthPlaceholder: 'qq',
  dayPlaceholder: 'uu',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ukioq',
  monthLabel: 'qaammat',
  dayLabel: 'ulloq',
  hourLabel: 'nalunaaquttap akunnera',
  minuteLabel: 'minutsi',
  secondLabel: 'sekundi',
  dayPeriodLabel: 'AM/PM',
  empty: 'Imaqanngilaq',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Ulloq toqqaruk',
  chooseDateTime: 'Ulloq piffissarlu toqqakkit',
  clear: 'Asaguk',
  close: 'Matuguk',
  time: 'Piffissaq',
  timeList: 'Piffissat',
  rangeUnderflow: 'Toqqaruk {min} imaluunniit kingusinnerusoq.',
  rangeOverflow: 'Toqqaruk {max} imaluunniit siusinnerusoq.',
  unavailable: 'Ulloq una atorneqarsinnaanngilaq.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Piffissaq toqqaruk',
  startDate: 'Aallartiffik',
  endDate: 'Naaffik',
  presets: 'Piareersimasut',
  apply: 'Atoruk',
  cancel: 'Taamaatiguk',
  clear: 'Asaguk',
  selectedDays: { one: 'Ulloq {count}', other: 'Ullut {count}' },
  noRange: 'Piffissaq toqqarneqanngilaq',
  rangeUnderflow: 'Toqqaruk {min} imaluunniit kingusinnerusoq.',
  rangeOverflow: 'Toqqaruk {max} imaluunniit siusinnerusoq.',
  tooShort: { one: 'Minnerpaamik ulloq {min} toqqaruk.', other: 'Minnerpaamik ullut {min} toqqakkit.' },
  tooLong: { one: 'Annerpaamik ulloq {max} toqqaruk.', other: 'Annerpaamik ullut {max} toqqakkit.' },
  reversed: 'Naaffik aallartiffiup siuaniippoq.',
  unavailable: 'Piffissami ulloq atorneqarsinnaanngitsoq ilaavoq.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Piffissaq toqqaruk',
  clear: 'Asaguk',
  timeList: 'Piffissat',
  rangeUnderflow: 'Toqqaruk {min} imaluunniit kingusinnerusoq.',
  rangeOverflow: 'Toqqaruk {max} imaluunniit siusinnerusoq.',
  unavailable: 'Piffissaq una atorneqarsinnaanngilaq.',
});
