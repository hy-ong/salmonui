// Wolof text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Weer wi weesu',
  nextMonth: 'Weer wi ci topp',
  previousYear: 'At mi weesu',
  nextYear: 'At mi ci topp',
  previousDecade: 'Fukki at yi weesu',
  nextDecade: 'Fukki at yi ci topp',
  today: 'Tey',
  weekNumber: 'Ay.',
  weekNumberHeader: 'Ayu-bis',
  weekNumberLabel: 'Ayu-bis {week}',
  rangeStartSelected: 'Bésu tàmbali bi tànneesna: {date}',
  selectedRange: '{start} – {end}, {count} fan',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'ww',
  dayPlaceholder: 'bb',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'Sub',
  yearLabel: 'at',
  monthLabel: 'weer',
  dayLabel: 'bés',
  hourLabel: 'waxtu',
  minuteLabel: 'simili',
  secondLabel: 'saa',
  dayPeriodLabel: 'Sub/Ngo',
  empty: 'Amul dara',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tànn bés',
  chooseDateTime: 'Tànn bés ak waxtu',
  clear: 'Setal',
  close: 'Tëj',
  time: 'Waxtu',
  timeList: 'Waxtu yi',
  rangeUnderflow: 'Tànnal {min} walla bés bu ko topp.',
  rangeOverflow: 'Tànnal {max} walla bés bu ko jiitu.',
  unavailable: 'Bés bii jàppandiwul.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tànn diggante bés yi',
  startDate: 'Bésu tàmbali',
  endDate: 'Bésu jeexital',
  presets: 'Tànneef yu waajal',
  apply: 'Jëfandikoo',
  cancel: 'Neenal',
  clear: 'Setal',
  selectedDays: '{count} fan',
  noRange: 'Tànnaguloo diggante',
  rangeUnderflow: 'Tànnal {min} walla bés bu ko topp.',
  rangeOverflow: 'Tànnal {max} walla bés bu ko jiitu.',
  tooShort: 'Tànnal lu mu néew-néew {min} fan.',
  tooLong: 'Bul tànn lu ëpp {max} fan.',
  reversed: 'Bésu jeexital bi dafa jiitu bésu tàmbali bi.',
  unavailable: 'Diggante bi am na bés bu jàppandiwul.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tànn waxtu',
  clear: 'Setal',
  timeList: 'Waxtu yi',
  rangeUnderflow: 'Tànnal {min} walla waxtu wu ko topp.',
  rangeOverflow: 'Tànnal {max} walla waxtu wu ko jiitu.',
  unavailable: 'Waxtu wii jàppandiwul.',
});
