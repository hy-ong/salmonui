// Icelandic text of the @salmonui/calendars families. `one` also covers 21,
// 31, ..., so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Fyrri mánuður',
  nextMonth: 'Næsti mánuður',
  previousYear: 'Fyrra ár',
  nextYear: 'Næsta ár',
  previousDecade: 'Fyrri áratugur',
  nextDecade: 'Næsti áratugur',
  today: 'Í dag',
  quarterLabel: 'F{quarter}',
  weekNumber: 'V.',
  weekNumberHeader: 'Vika',
  weekNumberLabel: 'Vika {week}',
  rangeStartSelected: 'Valinn upphafsdagur: {date}',
  rangeEndSelected: 'Valinn lokadagur: {date}',
  selectedRange: { one: '{start} – {end}, {count} dagur', other: '{start} – {end}, {count} dagar' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'áááá',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'f.h.',
  yearLabel: 'ár',
  quarterLabel: 'ársfjórðungur',
  monthLabel: 'mánuður',
  weekLabel: 'vika',
  dayLabel: 'dagur',
  hourLabel: 'klukkustund',
  minuteLabel: 'mínúta',
  secondLabel: 'sekúnda',
  dayPeriodLabel: 'f.h./e.h.',
  empty: 'Autt',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Velja dagsetningu',
  chooseDateTime: 'Velja dagsetningu og tíma',
  clear: 'Hreinsa',
  close: 'Loka',
  time: 'Tími',
  timeList: 'Tímasetningar',
  rangeUnderflow: 'Veldu {min} eða síðar.',
  rangeOverflow: 'Veldu {max} eða fyrr.',
  unavailable: 'Þessi dagsetning er ekki í boði.',
  now: 'Núna',
  apply: 'Nota',
  cancel: 'Hætta við',
  presets: 'Tilbúnir valkostir',
  removeDate: 'Fjarlægja: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Velja tímabil',
  startDate: 'Upphafsdagur',
  endDate: 'Lokadagur',
  startTime: 'Upphafstími',
  endTime: 'Lokatími',
  presets: 'Tilbúin tímabil',
  apply: 'Nota',
  cancel: 'Hætta við',
  clear: 'Hreinsa',
  selectedDays: { one: '{count} dagur', other: '{count} dagar' },
  noRange: 'Ekkert tímabil valið',
  rangeUnderflow: 'Veldu {min} eða síðar.',
  rangeOverflow: 'Veldu {max} eða fyrr.',
  tooShort: { one: 'Veldu að minnsta kosti {min} dag.', other: 'Veldu að minnsta kosti {min} daga.' },
  tooLong: { one: 'Veldu í mesta lagi {max} dag.', other: 'Veldu í mesta lagi {max} daga.' },
  reversed: 'Lokadagurinn er á undan upphafsdeginum.',
  unavailable: 'Á tímabilinu er dagsetning sem er ekki í boði.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Velja tíma',
  clear: 'Hreinsa',
  timeList: 'Tímasetningar',
  rangeUnderflow: 'Veldu {min} eða síðar.',
  rangeOverflow: 'Veldu {max} eða fyrr.',
  unavailable: 'Þessi tími er ekki í boði.',
  now: 'Núna',
  apply: 'Nota',
  cancel: 'Hætta við',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Velja tíma',
  startTime: 'Upphafstími',
  endTime: 'Lokatími',
  apply: 'Nota',
  cancel: 'Hætta við',
  clear: 'Hreinsa',
  now: 'Núna',
  presets: 'Tilbúin tímabil',
  rangeUnderflow: 'Veldu {min} eða síðar.',
  rangeOverflow: 'Veldu {max} eða fyrr.',
  unavailable: 'Þessi tími er ekki í boði.',
});
