// Zhuang (Standard Zhuang, Latin orthography) text of the @salmonui/calendars
// families. Zhuang has no plural forms: every count message has `other` only.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ndwen gonq',
  nextMonth: 'Ndwen laeng',
  previousYear: 'Bi gonq',
  nextYear: 'Bi laeng',
  previousDecade: 'Cib bi gonq',
  nextDecade: 'Cib bi laeng',
  today: 'Ngoenzneix',
  weekNumber: 'Sg',
  weekNumberHeader: 'Singhgiz',
  weekNumberLabel: 'Singhgiz daih {week}',
  rangeStartSelected: 'Gaenq genj {date} guh ngoenz haidaeuz',
  selectedRange: { other: '{start} daengz {end}, {count} ngoenz' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'bbbb',
  monthPlaceholder: 'nn',
  dayPlaceholder: 'ng',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'bi',
  monthLabel: 'ndwen',
  dayLabel: 'ngoenz',
  hourLabel: 'diemj',
  minuteLabel: 'faen',
  secondLabel: 'miux',
  dayPeriodLabel: 'banhaet/banringzgvaq',
  empty: 'Byouq',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Genj ngoenzgeiz',
  chooseDateTime: 'Genj ngoenzgeiz caeuq seizgan',
  clear: 'Cawz seuq',
  close: 'Haep',
  time: 'Seizgan',
  timeList: 'Gij seizgan',
  rangeUnderflow: 'Cingj genj mbouj caeux gvaq {min}.',
  rangeOverflow: 'Cingj genj mbouj laeng gvaq {max}.',
  unavailable: 'Aen ngoenzgeiz neix mbouj ndaej yungh.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Genj duenh ngoenzgeiz',
  startDate: 'Ngoenz haidaeuz',
  endDate: 'Ngoenz satbyai',
  presets: 'Gij dingh ndei',
  apply: 'Yungh',
  cancel: 'Cijsiuh',
  clear: 'Cawz seuq',
  selectedDays: { other: '{count} ngoenz' },
  noRange: 'Caengz genj duenh ngoenzgeiz',
  rangeUnderflow: 'Cingj genj mbouj caeux gvaq {min}.',
  rangeOverflow: 'Cingj genj mbouj laeng gvaq {max}.',
  tooShort: { other: 'Cingj genj ceiq noix {min} ngoenz.' },
  tooLong: { other: 'Cingj genj ceiq lai {max} ngoenz.' },
  reversed: 'Ngoenz satbyai youq ngoenz haidaeuz gonq.',
  unavailable: 'Duenh neix miz ngoenzgeiz mbouj ndaej yungh.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Genj seizgan',
  clear: 'Cawz seuq',
  timeList: 'Gij seizgan',
  rangeUnderflow: 'Cingj genj mbouj caeux gvaq {min}.',
  rangeOverflow: 'Cingj genj mbouj laeng gvaq {max}.',
  unavailable: 'Aen seizgan neix mbouj ndaej yungh.',
});
