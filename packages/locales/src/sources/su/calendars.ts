// Sundanese text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Bulan saméméhna',
  nextMonth: 'Bulan saterusna',
  previousYear: 'Taun saméméhna',
  nextYear: 'Taun saterusna',
  previousDecade: 'Dékade saméméhna',
  nextDecade: 'Dékade saterusna',
  today: 'Poé ieu',
  weekNumber: 'Mg',
  weekNumberHeader: 'Minggu',
  weekNumberLabel: 'Minggu ka-{week}',
  rangeStartSelected: '{date} dipilih jadi tanggal mimiti',
  selectedRange: '{start} nepi ka {end}, {count} poé',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'tttt',
  monthPlaceholder: 'bb',
  dayPlaceholder: 'pp',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'taun',
  monthLabel: 'bulan',
  dayLabel: 'poé',
  hourLabel: 'jam',
  minuteLabel: 'menit',
  secondLabel: 'detik',
  dayPeriodLabel: 'AM/PM',
  empty: 'Kosong',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pilih tanggal',
  chooseDateTime: 'Pilih tanggal jeung waktu',
  clear: 'Kosongkeun',
  close: 'Tutup',
  time: 'Waktu',
  timeList: 'Daptar waktu',
  rangeUnderflow: 'Pilih {min} atawa sanggeusna.',
  rangeOverflow: 'Pilih {max} atawa saméméhna.',
  unavailable: 'Tanggal ieu teu sayogi.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih rentang tanggal',
  startDate: 'Tanggal mimiti',
  endDate: 'Tanggal ahir',
  presets: 'Pilihan siap',
  apply: 'Larapkeun',
  cancel: 'Bolaykeun',
  clear: 'Kosongkeun',
  selectedDays: '{count} poé',
  noRange: 'Can aya rentang nu dipilih',
  rangeUnderflow: 'Pilih {min} atawa sanggeusna.',
  rangeOverflow: 'Pilih {max} atawa saméméhna.',
  tooShort: 'Pilih sahenteuna {min} poé.',
  tooLong: 'Pilih pangloba {max} poé.',
  reversed: 'Tanggal ahir aya saméméh tanggal mimiti.',
  unavailable: 'Rentang ieu ngawengku tanggal nu teu sayogi.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pilih waktu',
  clear: 'Kosongkeun',
  timeList: 'Daptar waktu',
  rangeUnderflow: 'Pilih {min} atawa sanggeusna.',
  rangeOverflow: 'Pilih {max} atawa saméméhna.',
  unavailable: 'Waktu ieu teu sayogi.',
});
