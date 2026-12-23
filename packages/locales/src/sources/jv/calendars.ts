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
  quarterPlaceholder: '–',
  monthPlaceholder: 'ss',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'Isuk',
  yearLabel: 'taun',
  quarterLabel: 'triwulan',
  monthLabel: 'sasi',
  weekLabel: 'pekan',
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
  now: 'Saiki',
  apply: 'Trapake',
  cancel: 'Batal',
  presets: 'Pilihan cepet',
  removeDate: 'Copot {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih rentang tanggal',
  startDate: 'Tanggal wiwitan',
  endDate: 'Tanggal pungkasan',
  startTime: 'Wektu wiwitan',
  endTime: 'Wektu pungkasan',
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
  now: 'Saiki',
  apply: 'Trapake',
  cancel: 'Batal',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih wektu',
  startTime: 'Wektu wiwitan',
  endTime: 'Wektu pungkasan',
  apply: 'Trapake',
  cancel: 'Batal',
  clear: 'Kothongake',
  now: 'Saiki',
  presets: 'Pilihan cepet',
  rangeUnderflow: 'Pilih {min} utawa sawise.',
  rangeOverflow: 'Pilih {max} utawa sadurunge.',
  unavailable: 'Wektu iki ora bisa dipilih.',
});
