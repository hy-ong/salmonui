// id text of the @salmonui/calendars families (see ../id.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Bulan sebelumnya',
  nextMonth: 'Bulan berikutnya',
  previousYear: 'Tahun sebelumnya',
  nextYear: 'Tahun berikutnya',
  previousDecade: 'Dekade sebelumnya',
  nextDecade: 'Dekade berikutnya',
  today: 'Hari ini',
  quarterLabel: 'Kuartal {quarter}',
  weekNumber: 'Mg',
  weekNumberHeader: 'Minggu',
  weekNumberLabel: 'Minggu {week}',
  rangeStartSelected: '{date} dipilih sebagai tanggal mulai',
  rangeEndSelected: '{date} dipilih sebagai tanggal akhir',
  selectedRange: '{start} hingga {end}, {count} hari',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'tttt',
  quarterPlaceholder: '–',
  monthPlaceholder: 'bb',
  weekPlaceholder: '––',
  dayPlaceholder: 'hh',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'tahun',
  quarterLabel: 'kuartal',
  monthLabel: 'bulan',
  weekLabel: 'minggu',
  dayLabel: 'hari',
  hourLabel: 'jam',
  minuteLabel: 'menit',
  secondLabel: 'detik',
  dayPeriodLabel: 'AM/PM',
  empty: 'Kosong',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pilih tanggal',
  chooseDateTime: 'Pilih tanggal dan waktu',
  clear: 'Bersihkan',
  close: 'Tutup',
  time: 'Waktu',
  timeList: 'Pilihan waktu',
  rangeUnderflow: 'Pilih {min} atau setelahnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  unavailable: 'Tanggal ini tidak tersedia.',
  now: 'Sekarang',
  apply: 'Terapkan',
  cancel: 'Batal',
  presets: 'Pilihan cepat',
  removeDate: 'Keluarkan {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih rentang tanggal',
  startDate: 'Tanggal mulai',
  endDate: 'Tanggal akhir',
  startTime: 'Waktu mulai',
  endTime: 'Waktu akhir',
  presets: 'Pilihan cepat',
  apply: 'Terapkan',
  cancel: 'Batal',
  clear: 'Bersihkan',
  selectedDays: '{count} hari',
  noRange: 'Belum ada rentang yang dipilih',
  rangeUnderflow: 'Pilih {min} atau setelahnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  tooShort: 'Pilih minimal {min} hari.',
  tooLong: 'Pilih maksimal {max} hari.',
  reversed: 'Tanggal akhir lebih awal dari tanggal mulai.',
  unavailable: 'Rentang ini mencakup tanggal yang tidak tersedia.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pilih waktu',
  clear: 'Bersihkan',
  timeList: 'Pilihan waktu',
  rangeUnderflow: 'Pilih {min} atau setelahnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  unavailable: 'Waktu ini tidak tersedia.',
  now: 'Sekarang',
  apply: 'Terapkan',
  cancel: 'Batal',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih waktu',
  startTime: 'Waktu mulai',
  endTime: 'Waktu akhir',
  apply: 'Terapkan',
  cancel: 'Batal',
  clear: 'Bersihkan',
  now: 'Sekarang',
  presets: 'Pilihan cepat',
  rangeUnderflow: 'Pilih {min} atau setelahnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  unavailable: 'Waktu ini tidak tersedia.',
});
