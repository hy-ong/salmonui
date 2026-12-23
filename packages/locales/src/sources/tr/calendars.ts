// tr text of the @salmonui/calendars families (see ../tr.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Önceki ay',
  nextMonth: 'Sonraki ay',
  previousYear: 'Önceki yıl',
  nextYear: 'Sonraki yıl',
  previousDecade: 'Önceki on yıl',
  nextDecade: 'Sonraki on yıl',
  today: 'Bugün',
  quarterLabel: '{quarter}. çeyrek',
  weekNumber: 'Hf.',
  weekNumberHeader: 'Hafta',
  weekNumberLabel: 'Hafta {week}',
  rangeStartSelected: 'Seçilen başlangıç tarihi: {date}',
  rangeEndSelected: 'Seçilen bitiş tarihi: {date}',
  selectedRange: { one: '{start} – {end}, {count} gün', other: '{start} – {end}, {count} gün' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'yyyy',
  quarterPlaceholder: '–',
  monthPlaceholder: 'aa',
  weekPlaceholder: '––',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ÖÖ',
  yearLabel: 'yıl',
  quarterLabel: 'çeyrek',
  monthLabel: 'ay',
  weekLabel: 'hafta',
  dayLabel: 'gün',
  hourLabel: 'saat',
  minuteLabel: 'dakika',
  secondLabel: 'saniye',
  dayPeriodLabel: 'ÖÖ/ÖS',
  empty: 'Boş',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tarih seç',
  chooseDateTime: 'Tarih ve saat seç',
  clear: 'Temizle',
  close: 'Kapat',
  time: 'Saat',
  timeList: 'Saatler',
  rangeUnderflow: 'En erken şu tarihi seçin: {min}.',
  rangeOverflow: 'En geç şu tarihi seçin: {max}.',
  unavailable: 'Bu tarih kullanılamıyor.',
  now: 'Şimdi',
  apply: 'Uygula',
  cancel: 'İptal',
  presets: 'Hazır seçenekler',
  removeDate: 'Kaldır: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tarih aralığı seç',
  startDate: 'Başlangıç tarihi',
  endDate: 'Bitiş tarihi',
  startTime: 'Başlangıç saati',
  endTime: 'Bitiş saati',
  presets: 'Hazır aralıklar',
  apply: 'Uygula',
  cancel: 'İptal',
  clear: 'Temizle',
  selectedDays: { one: '{count} gün', other: '{count} gün' },
  noRange: 'Aralık seçilmedi',
  rangeUnderflow: 'En erken şu tarihi seçin: {min}.',
  rangeOverflow: 'En geç şu tarihi seçin: {max}.',
  tooShort: 'En az {min} gün seçin.',
  tooLong: 'En fazla {max} gün seçin.',
  reversed: 'Bitiş tarihi başlangıç tarihinden önce.',
  unavailable: 'Aralık, kullanılamayan bir tarih içeriyor.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Saat seç',
  clear: 'Temizle',
  timeList: 'Saatler',
  rangeUnderflow: 'En erken şu saati seçin: {min}.',
  rangeOverflow: 'En geç şu saati seçin: {max}.',
  unavailable: 'Bu saat kullanılamıyor.',
  now: 'Şimdi',
  apply: 'Uygula',
  cancel: 'İptal',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Saat seç',
  startTime: 'Başlangıç saati',
  endTime: 'Bitiş saati',
  apply: 'Uygula',
  cancel: 'İptal',
  clear: 'Temizle',
  now: 'Şimdi',
  presets: 'Hazır aralıklar',
  rangeUnderflow: 'En erken şu saati seçin: {min}.',
  rangeOverflow: 'En geç şu saati seçin: {max}.',
  unavailable: 'Bu saat kullanılamıyor.',
});
