// Javanese (ngoko, Latin script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Sasi sadurunge',
  nextMonth: 'Sasi sabanjure',
  previousYear: 'Taun sadurunge',
  nextYear: 'Taun sabanjure',
  previousDecade: 'Dasawarsa sadurunge',
  nextDecade: 'Dasawarsa sabanjure',
  today: 'Dina iki',
  quarterLabel: 'Triwulan {quarter}',
  weekNumber: 'Pkn',
  weekNumberHeader: 'Pekan',
  weekNumberLabel: 'Pekan {week}',
  rangeStartSelected: '{date} dipilih dadi tanggal wiwitan',
  rangeEndSelected: '{date} dipilih dadi tanggal pungkasan',
  selectedRange: '{start} nganti {end}, {count} dina',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'tttt',
  monthPlaceholder: 'ss',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'Isuk',
  yearLabel: 'taun',
  monthLabel: 'sasi',
  dayLabel: 'dina',
  hourLabel: 'jam',
  minuteLabel: 'menit',
  secondLabel: 'detik',
  dayPeriodLabel: 'Isuk/Wengi',
  empty: 'Kothong',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pilih tanggal',
  chooseDateTime: 'Pilih tanggal lan wektu',
  clear: 'Kothongake',
  close: 'Tutup',
  time: 'Wektu',
  timeList: 'Dhaptar wektu',
  rangeUnderflow: 'Pilih {min} utawa sawise.',
  rangeOverflow: 'Pilih {max} utawa sadurunge.',
  unavailable: 'Tanggal iki ora bisa dipilih.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih rentang tanggal',
  startDate: 'Tanggal wiwitan',
  endDate: 'Tanggal pungkasan',
  presets: 'Pilihan cepet',
  apply: 'Trapake',
  cancel: 'Batal',
  clear: 'Kothongake',
  selectedDays: '{count} dina',
  noRange: 'Durung ana rentang sing dipilih',
  rangeUnderflow: 'Pilih {min} utawa sawise.',
  rangeOverflow: 'Pilih {max} utawa sadurunge.',
  tooShort: 'Pilih paling sethithik {min} dina.',
  tooLong: 'Pilih paling akeh {max} dina.',
  reversed: 'Tanggal pungkasan ana ing sadurunge tanggal wiwitan.',
  unavailable: 'Ing rentang iki ana tanggal sing ora bisa dipilih.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pilih wektu',
  clear: 'Kothongake',
  timeList: 'Dhaptar wektu',
  rangeUnderflow: 'Pilih {min} utawa sawise.',
  rangeOverflow: 'Pilih {max} utawa sadurunge.',
  unavailable: 'Wektu iki ora bisa dipilih.',
});
