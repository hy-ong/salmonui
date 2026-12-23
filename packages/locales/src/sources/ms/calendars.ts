// ms text of the @salmonui/calendars families (see ../ms.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Bulan sebelumnya',
  nextMonth: 'Bulan seterusnya',
  previousYear: 'Tahun sebelumnya',
  nextYear: 'Tahun seterusnya',
  previousDecade: 'Dekad sebelumnya',
  nextDecade: 'Dekad seterusnya',
  today: 'Hari ini',
  quarterLabel: 'Suku tahun {quarter}',
  weekNumber: 'Mg',
  weekNumberHeader: 'Minggu',
  weekNumberLabel: 'Minggu {week}',
  rangeStartSelected: '{date} dipilih sebagai tarikh mula',
  rangeEndSelected: '{date} dipilih sebagai tarikh akhir',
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
  dayPeriodPlaceholder: 'PG',
  yearLabel: 'tahun',
  quarterLabel: 'suku tahun',
  monthLabel: 'bulan',
  weekLabel: 'minggu',
  dayLabel: 'hari',
  hourLabel: 'jam',
  minuteLabel: 'minit',
  secondLabel: 'saat',
  dayPeriodLabel: 'PG/PTG',
  empty: 'Kosong',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pilih tarikh',
  chooseDateTime: 'Pilih tarikh dan masa',
  clear: 'Kosongkan',
  close: 'Tutup',
  time: 'Masa',
  timeList: 'Pilihan masa',
  rangeUnderflow: 'Pilih {min} atau selepasnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  unavailable: 'Tarikh ini tidak tersedia.',
  now: 'Sekarang',
  apply: 'Gunakan',
  cancel: 'Batal',
  presets: 'Pilihan pantas',
  removeDate: 'Alih keluar {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih julat tarikh',
  startDate: 'Tarikh mula',
  endDate: 'Tarikh akhir',
  startTime: 'Masa mula',
  endTime: 'Masa akhir',
  presets: 'Pilihan pantas',
  apply: 'Gunakan',
  cancel: 'Batal',
  clear: 'Kosongkan',
  selectedDays: '{count} hari',
  noRange: 'Tiada julat dipilih',
  rangeUnderflow: 'Pilih {min} atau selepasnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  tooShort: 'Pilih sekurang-kurangnya {min} hari.',
  tooLong: 'Pilih selebih-lebihnya {max} hari.',
  reversed: 'Tarikh akhir lebih awal daripada tarikh mula.',
  unavailable: 'Julat ini mengandungi tarikh yang tidak tersedia.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pilih masa',
  clear: 'Kosongkan',
  timeList: 'Pilihan masa',
  rangeUnderflow: 'Pilih {min} atau selepasnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  unavailable: 'Masa ini tidak tersedia.',
  now: 'Sekarang',
  apply: 'Gunakan',
  cancel: 'Batal',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pilih masa',
  startTime: 'Masa mula',
  endTime: 'Masa akhir',
  apply: 'Gunakan',
  cancel: 'Batal',
  clear: 'Kosongkan',
  now: 'Sekarang',
  presets: 'Pilihan pantas',
  rangeUnderflow: 'Pilih {min} atau selepasnya.',
  rangeOverflow: 'Pilih {max} atau sebelumnya.',
  unavailable: 'Masa ini tidak tersedia.',
});
