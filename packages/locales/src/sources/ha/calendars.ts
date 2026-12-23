// Hausa text of the @salmonui/calendars families. Numbers follow the noun.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Watan baya',
  nextMonth: 'Wata na gaba',
  previousYear: 'Shekarar baya',
  nextYear: 'Shekara ta gaba',
  previousDecade: 'Shekaru goma na baya',
  nextDecade: 'Shekaru goma na gaba',
  today: 'Yau',
  quarterLabel: 'Kwata {quarter}',
  weekNumber: 'Mk',
  weekNumberHeader: 'Mako',
  weekNumberLabel: 'Mako na {week}',
  rangeStartSelected: 'An zaɓi {date} a matsayin ranar farawa',
  rangeEndSelected: 'An zaɓi {date} a matsayin ranar ƙarewa',
  selectedRange: { one: '{start} zuwa {end}, kwana {count}', other: '{start} zuwa {end}, kwanaki {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ww',
  weekPlaceholder: '––',
  dayPlaceholder: 'rr',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'SF',
  yearLabel: 'shekara',
  quarterLabel: 'kwata',
  monthLabel: 'wata',
  weekLabel: 'mako',
  dayLabel: 'rana',
  hourLabel: 'awa',
  minuteLabel: 'minti',
  secondLabel: 'daƙiƙa',
  dayPeriodLabel: 'SF/YM',
  empty: 'Babu komai',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Zaɓi kwanan wata',
  chooseDateTime: 'Zaɓi kwanan wata da lokaci',
  clear: 'Share',
  close: 'Rufe',
  time: 'Lokaci',
  timeList: 'Jerin lokuta',
  rangeUnderflow: 'Zaɓi {min} ko bayansa.',
  rangeOverflow: 'Zaɓi {max} ko kafinsa.',
  unavailable: 'Ba a iya zaɓar wannan kwanan wata.',
  now: 'Yanzu',
  apply: 'Aiwatar',
  cancel: 'Soke',
  presets: 'Zaɓuɓɓukan da aka shirya',
  removeDate: 'Cire {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Zaɓi tsakanin kwanakin wata',
  startDate: 'Ranar farawa',
  endDate: 'Ranar ƙarewa',
  startTime: 'Lokacin farawa',
  endTime: 'Lokacin ƙarewa',
  presets: 'Zaɓuɓɓukan da aka shirya',
  apply: 'Aiwatar',
  cancel: 'Soke',
  clear: 'Share',
  selectedDays: { one: 'Kwana {count}', other: 'Kwanaki {count}' },
  noRange: 'Ba a zaɓi kwanakin wata ba',
  rangeUnderflow: 'Zaɓi {min} ko bayansa.',
  rangeOverflow: 'Zaɓi {max} ko kafinsa.',
  tooShort: { one: 'Zaɓi aƙalla kwana {min}.', other: 'Zaɓi aƙalla kwanaki {min}.' },
  tooLong: { one: 'Zaɓi kwana {max} kawai.', other: 'Kada a zaɓi fiye da kwanaki {max}.' },
  reversed: 'Ranar ƙarewa tana kafin ranar farawa.',
  unavailable: 'Akwai ranar da ba a iya zaɓa a tsakanin kwanakin.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Zaɓi lokaci',
  clear: 'Share',
  timeList: 'Jerin lokuta',
  rangeUnderflow: 'Zaɓi {min} ko bayansa.',
  rangeOverflow: 'Zaɓi {max} ko kafinsa.',
  unavailable: 'Ba a iya zaɓar wannan lokaci.',
  now: 'Yanzu',
  apply: 'Aiwatar',
  cancel: 'Soke',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Zaɓi lokaci',
  startTime: 'Lokacin farawa',
  endTime: 'Lokacin ƙarewa',
  apply: 'Aiwatar',
  cancel: 'Soke',
  clear: 'Share',
  now: 'Yanzu',
  presets: 'Zaɓuɓɓukan da aka shirya',
  rangeUnderflow: 'Zaɓi {min} ko bayansa.',
  rangeOverflow: 'Zaɓi {max} ko kafinsa.',
  unavailable: 'Ba a iya zaɓar wannan lokaci.',
});
