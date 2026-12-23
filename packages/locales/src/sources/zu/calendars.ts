// Zulu text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

// Counts follow the CLDR unit pattern: the number, then the noun ("3 izinsuku").
export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Inyanga edlule',
  nextMonth: 'Inyanga elandelayo',
  previousYear: 'Unyaka odlule',
  nextYear: 'Unyaka olandelayo',
  previousDecade: 'Amashumi eminyaka adlule',
  nextDecade: 'Amashumi eminyaka alandelayo',
  today: 'Namuhla',
  quarterLabel: 'Ikota {quarter}',
  weekNumber: 'Iv.',
  weekNumberHeader: 'Iviki',
  weekNumberLabel: 'Iviki {week}',
  rangeStartSelected: 'Usuku lokuqala olukhethiwe: {date}',
  rangeEndSelected: 'Usuku lokugcina olukhethiwe: {date}',
  selectedRange: { one: '{start} kuya ku-{end}, {count} usuku', other: '{start} kuya ku-{end}, {count} izinsuku' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'uuuu',
  quarterPlaceholder: '–',
  monthPlaceholder: 'nn',
  weekPlaceholder: '––',
  dayPlaceholder: 'ss',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'unyaka',
  quarterLabel: 'ikota',
  monthLabel: 'inyanga',
  weekLabel: 'iviki',
  dayLabel: 'usuku',
  hourLabel: 'ihora',
  minuteLabel: 'iminithi',
  secondLabel: 'isekhondi',
  dayPeriodLabel: 'AM/PM',
  empty: 'Akunalutho',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Khetha usuku',
  chooseDateTime: 'Khetha usuku nesikhathi',
  clear: 'Sula',
  close: 'Vala',
  time: 'Isikhathi',
  timeList: 'Izikhathi',
  rangeUnderflow: 'Okuncane okuvumelekile: {min}.',
  rangeOverflow: 'Okukhulu okuvumelekile: {max}.',
  unavailable: 'Lolu suku alutholakali.',
  now: 'Manje',
  apply: 'Sebenzisa',
  cancel: 'Khansela',
  presets: 'Izinketho ezisethiwe',
  removeDate: 'Susa: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Khetha ibanga lezinsuku',
  startDate: 'Usuku lokuqala',
  endDate: 'Usuku lokugcina',
  startTime: 'Isikhathi sokuqala',
  endTime: 'Isikhathi sokugcina',
  presets: 'Amabanga asethiwe',
  apply: 'Sebenzisa',
  cancel: 'Khansela',
  clear: 'Sula',
  selectedDays: { one: '{count} usuku', other: '{count} izinsuku' },
  noRange: 'Alikho ibanga elikhethiwe',
  rangeUnderflow: 'Okuncane okuvumelekile: {min}.',
  rangeOverflow: 'Okukhulu okuvumelekile: {max}.',
  tooShort: { one: 'Khetha okungenani {min} usuku.', other: 'Khetha okungenani {min} izinsuku.' },
  tooLong: { one: 'Khetha {max} usuku noma ngaphansi.', other: 'Khetha {max} izinsuku noma ngaphansi.' },
  reversed: 'Usuku lokugcina lungaphambi kosuku lokuqala.',
  unavailable: 'Ibanga linosuku olungatholakali.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Khetha isikhathi',
  clear: 'Sula',
  timeList: 'Izikhathi',
  rangeUnderflow: 'Okuncane okuvumelekile: {min}.',
  rangeOverflow: 'Okukhulu okuvumelekile: {max}.',
  unavailable: 'Lesi sikhathi asitholakali.',
  now: 'Manje',
  apply: 'Sebenzisa',
  cancel: 'Khansela',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Khetha isikhathi',
  startTime: 'Isikhathi sokuqala',
  endTime: 'Isikhathi sokugcina',
  apply: 'Sebenzisa',
  cancel: 'Khansela',
  clear: 'Sula',
  now: 'Manje',
  presets: 'Amabanga asethiwe',
  rangeUnderflow: 'Okuncane okuvumelekile: {min}.',
  rangeOverflow: 'Okukhulu okuvumelekile: {max}.',
  unavailable: 'Lesi sikhathi asitholakali.',
});
