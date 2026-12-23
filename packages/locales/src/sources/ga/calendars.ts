// Irish text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'An mhí roimhe seo',
  nextMonth: 'An chéad mhí eile',
  previousYear: 'An bhliain roimhe seo',
  nextYear: 'An chéad bhliain eile',
  previousDecade: 'Na deich mbliana roimhe seo',
  nextDecade: 'Na chéad deich mbliana eile',
  today: 'Inniu',
  quarterLabel: 'R{quarter}',
  weekNumber: 'Scht',
  weekNumberHeader: 'Seachtain',
  weekNumberLabel: 'Seachtain {week}',
  rangeStartSelected: 'Dáta tosaigh roghnaithe: {date}',
  rangeEndSelected: 'Dáta deiridh roghnaithe: {date}',
  // "lá" never changes after a number.
  selectedRange: '{start} go dtí {end}, {count} lá',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  // bliain, mí, lá.
  yearPlaceholder: 'bbbb',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'll',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'r.n.',
  yearLabel: 'bliain',
  quarterLabel: 'ráithe',
  monthLabel: 'mí',
  weekLabel: 'seachtain',
  dayLabel: 'lá',
  hourLabel: 'uair',
  minuteLabel: 'nóiméad',
  secondLabel: 'soicind',
  dayPeriodLabel: 'r.n./i.n.',
  empty: 'Folamh',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Roghnaigh dáta',
  chooseDateTime: 'Roghnaigh dáta agus am',
  clear: 'Glan',
  close: 'Dún',
  time: 'Am',
  timeList: 'Amanna',
  rangeUnderflow: 'Roghnaigh {min} nó níos déanaí.',
  rangeOverflow: 'Roghnaigh {max} nó níos luaithe.',
  unavailable: 'Níl an dáta seo ar fáil.',
  now: 'Anois',
  apply: 'Cuir i bhfeidhm',
  cancel: 'Cealaigh',
  presets: 'Réamhshocruithe',
  removeDate: 'Bain {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Roghnaigh raon dátaí',
  startDate: 'Dáta tosaigh',
  endDate: 'Dáta deiridh',
  startTime: 'Am tosaigh',
  endTime: 'Am deiridh',
  presets: 'Réamhshocruithe',
  apply: 'Cuir i bhfeidhm',
  cancel: 'Cealaigh',
  clear: 'Glan',
  selectedDays: '{count} lá',
  noRange: 'Níl aon raon roghnaithe',
  rangeUnderflow: 'Roghnaigh {min} nó níos déanaí.',
  rangeOverflow: 'Roghnaigh {max} nó níos luaithe.',
  tooShort: 'Roghnaigh {min} lá ar a laghad.',
  tooLong: 'Roghnaigh {max} lá ar a mhéad.',
  reversed: 'Tá an dáta deiridh roimh an dáta tosaigh.',
  unavailable: 'Tá dáta nach bhfuil ar fáil sa raon.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Roghnaigh am',
  clear: 'Glan',
  timeList: 'Amanna',
  rangeUnderflow: 'Roghnaigh {min} nó níos déanaí.',
  rangeOverflow: 'Roghnaigh {max} nó níos luaithe.',
  unavailable: 'Níl an t-am seo ar fáil.',
  now: 'Anois',
  apply: 'Cuir i bhfeidhm',
  cancel: 'Cealaigh',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Roghnaigh am',
  startTime: 'Am tosaigh',
  endTime: 'Am deiridh',
  apply: 'Cuir i bhfeidhm',
  cancel: 'Cealaigh',
  clear: 'Glan',
  now: 'Anois',
  presets: 'Réamhshocruithe',
  rangeUnderflow: 'Roghnaigh {min} nó níos déanaí.',
  rangeOverflow: 'Roghnaigh {max} nó níos luaithe.',
  unavailable: 'Níl an t-am seo ar fáil.',
});
