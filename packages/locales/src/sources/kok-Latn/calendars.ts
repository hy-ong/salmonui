// Konkani (Latin, Romi Konknni) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Fattlo mhoino',
  nextMonth: 'Fuddlo mhoino',
  previousYear: 'Fattlem vors',
  nextYear: 'Fuddlem vors',
  previousDecade: 'Fattlem doxok',
  nextDecade: 'Fuddlem doxok',
  today: 'Aiz',
  weekNumber: 'Hof.',
  weekNumberHeader: 'Hoftto',
  weekNumberLabel: 'Hoftto {week}',
  rangeStartSelected: 'Survatechi tarik vinchli: {date}',
  selectedRange: { one: '{start} thaun {end} meren, {count} dis', other: '{start} thaun {end} meren, {count} dis' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'vvvv',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'vors',
  monthLabel: 'mhoino',
  dayLabel: 'dis',
  hourLabel: 'vor',
  minuteLabel: 'minut',
  secondLabel: 'sekond',
  dayPeriodLabel: 'AM/PM',
  empty: 'Rikamem',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tarik vinchat',
  chooseDateTime: 'Tarik ani vell vinchat',
  clear: 'Pusat',
  close: 'Bond korat',
  time: 'Vell',
  timeList: 'Vellanchi volleri',
  rangeUnderflow: '{min} vo tache uprantli tarik vinchat.',
  rangeOverflow: '{max} vo tache adli tarik vinchat.',
  unavailable: 'Hi tarik uplobdh na.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tarkanchi mudot vinchat',
  startDate: 'Survatechi tarik',
  endDate: 'Xevttachi tarik',
  presets: 'Toiar poryay',
  apply: 'Lagu korat',
  cancel: 'Rodd korat',
  clear: 'Pusat',
  selectedDays: { one: '{count} dis', other: '{count} dis' },
  noRange: 'Mudot vinchunk na',
  rangeUnderflow: '{min} vo tache uprantli tarik vinchat.',
  rangeOverflow: '{max} vo tache adli tarik vinchat.',
  tooShort: { one: 'Unneant unno {min} dis vinchat.', other: 'Unneant unne {min} dis vinchat.' },
  tooLong: { one: 'Choddant chodd {max} dis vinchat.', other: 'Choddant chodd {max} dis vinchat.' },
  reversed: 'Xevttachi tarik survatechea tarkhe adim asa.',
  unavailable: 'Hea mudotint uplobdh nasloli tarik asa.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vell vinchat',
  clear: 'Pusat',
  timeList: 'Vellanchi volleri',
  rangeUnderflow: '{min} vo tache uprantlo vell vinchat.',
  rangeOverflow: '{max} vo tache adlo vell vinchat.',
  unavailable: 'Ho vell uplobdh na.',
});
