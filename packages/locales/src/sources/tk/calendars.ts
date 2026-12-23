// Turkmen text of the @salmonui/calendars families. Nouns stay singular
// after a number, so the plural forms are the same.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Öňki aý',
  nextMonth: 'Indiki aý',
  previousYear: 'Öňki ýyl',
  nextYear: 'Indiki ýyl',
  previousDecade: 'Öňki onýyllyk',
  nextDecade: 'Indiki onýyllyk',
  today: 'Şu gün',
  quarterLabel: 'Çär. {quarter}',
  weekNumber: 'Hep.',
  weekNumberHeader: 'Hepde',
  weekNumberLabel: 'Hepde {week}',
  rangeStartSelected: 'Başlangyç sene saýlandy: {date}',
  rangeEndSelected: 'Gutarýan sene saýlandy: {date}',
  selectedRange: { one: '{start} – {end}, {count} gün', other: '{start} – {end}, {count} gün' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ýýýý',
  quarterPlaceholder: '–',
  monthPlaceholder: 'aa',
  weekPlaceholder: '––',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'go.öň',
  yearLabel: 'ýyl',
  quarterLabel: 'çärýek',
  monthLabel: 'aý',
  weekLabel: 'hepde',
  dayLabel: 'gün',
  hourLabel: 'sagat',
  minuteLabel: 'minut',
  secondLabel: 'sekunt',
  dayPeriodLabel: 'günortadan öň/günortadan soň',
  empty: 'Boş',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Senäni saýlaň',
  chooseDateTime: 'Senäni we wagty saýlaň',
  clear: 'Arassala',
  close: 'Ýap',
  time: 'Wagt',
  timeList: 'Wagtlar',
  rangeUnderflow: '{min} ýa-da ondan soňky bahany saýlaň.',
  rangeOverflow: '{max} ýa-da ondan öňki bahany saýlaň.',
  unavailable: 'Bu senäni saýlap bolmaýar.',
  now: 'Häzir',
  apply: 'Ulan',
  cancel: 'Ýatyr',
  presets: 'Taýýar saýlamalar',
  removeDate: 'Aýyr: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Sene aralygyny saýlaň',
  startDate: 'Başlangyç sene',
  endDate: 'Gutarýan sene',
  startTime: 'Başlangyç wagt',
  endTime: 'Gutarýan wagt',
  presets: 'Taýýar aralyklar',
  apply: 'Ulan',
  cancel: 'Ýatyr',
  clear: 'Arassala',
  selectedDays: { one: '{count} gün', other: '{count} gün' },
  noRange: 'Aralyk saýlanmady',
  rangeUnderflow: '{min} ýa-da ondan soňky bahany saýlaň.',
  rangeOverflow: '{max} ýa-da ondan öňki bahany saýlaň.',
  tooShort: { one: 'Azyndan {min} gün saýlaň.', other: 'Azyndan {min} gün saýlaň.' },
  tooLong: { one: 'Iň köp {max} gün saýlaň.', other: 'Iň köp {max} gün saýlaň.' },
  reversed: 'Gutarýan sene başlangyç seneden öň gelýär.',
  unavailable: 'Aralykda saýlap bolmaýan sene bar.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Wagty saýlaň',
  clear: 'Arassala',
  timeList: 'Wagtlar',
  rangeUnderflow: '{min} ýa-da ondan soňky bahany saýlaň.',
  rangeOverflow: '{max} ýa-da ondan öňki bahany saýlaň.',
  unavailable: 'Bu wagty saýlap bolmaýar.',
  now: 'Häzir',
  apply: 'Ulan',
  cancel: 'Ýatyr',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Wagty saýlaň',
  startTime: 'Başlangyç wagt',
  endTime: 'Gutarýan wagt',
  apply: 'Ulan',
  cancel: 'Ýatyr',
  clear: 'Arassala',
  now: 'Häzir',
  presets: 'Taýýar aralyklar',
  rangeUnderflow: '{min} ýa-da ondan soňky bahany saýlaň.',
  rangeOverflow: '{max} ýa-da ondan öňki bahany saýlaň.',
  unavailable: 'Bu wagty saýlap bolmaýar.',
});
