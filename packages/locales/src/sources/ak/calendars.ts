// Akan (Twi) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Bosome a atwam',
  nextMonth: 'Bosome a ɛdi hɔ',
  previousYear: 'Afe a atwam',
  nextYear: 'Afe a ɛdi hɔ',
  previousDecade: 'Mfeɛ du a atwam',
  nextDecade: 'Mfeɛ du a ɛdi hɔ',
  today: 'Ɛnnɛ',
  quarterLabel: 'K{quarter}',
  weekNumber: 'Nnw',
  weekNumberHeader: 'Nnawɔtwe',
  weekNumberLabel: 'Nnawɔtwe {week}',
  rangeStartSelected: 'Wɔapaw {date} sɛ mfiaseɛ da',
  rangeEndSelected: 'Wɔapaw {date} sɛ awieeɛ da',
  selectedRange: { one: '{start} kɔsi {end}, da {count}', other: '{start} kɔsi {end}, nna {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'bb',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AN',
  yearLabel: 'afe',
  quarterLabel: 'kɔta',
  monthLabel: 'bosome',
  weekLabel: 'nnawɔtwe',
  dayLabel: 'da',
  hourLabel: 'dɔnhwere',
  minuteLabel: 'sima',
  secondLabel: 'simasin',
  dayPeriodLabel: 'AN/EW',
  empty: 'Hwee nni mu',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Paw da',
  chooseDateTime: 'Paw da ne berɛ',
  clear: 'Yi firi mu',
  close: 'To mu',
  time: 'Berɛ',
  timeList: 'Mmerɛ',
  rangeUnderflow: 'Paw {min} anaa deɛ ɛdi akyire.',
  rangeOverflow: 'Paw {max} anaa deɛ ɛdi anim.',
  unavailable: 'Worentumi mpaw saa da yi.',
  now: 'Seesei',
  apply: 'Fa di dwuma',
  cancel: 'Twa mu',
  presets: 'Deɛ wɔahyehyɛ dada',
  removeDate: 'Yi {date} firi hɔ',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Paw mfiaseɛ da ne awieeɛ da',
  startDate: 'Mfiaseɛ da',
  endDate: 'Awieeɛ da',
  startTime: 'Mfiaseɛ berɛ',
  endTime: 'Awieeɛ berɛ',
  presets: 'Deɛ wɔahyehyɛ dada',
  apply: 'Fa di dwuma',
  cancel: 'Twa mu',
  clear: 'Yi firi mu',
  selectedDays: { one: 'da {count}', other: 'nna {count}' },
  noRange: 'Wɔmpaw nna biara',
  rangeUnderflow: 'Paw {min} anaa deɛ ɛdi akyire.',
  rangeOverflow: 'Paw {max} anaa deɛ ɛdi anim.',
  tooShort: { one: 'Ɛsɛ sɛ wopaw da {min} anaa deɛ ɛboro saa.', other: 'Ɛsɛ sɛ wopaw nna {min} anaa deɛ ɛboro saa.' },
  tooLong: { one: 'Mma deɛ wobɛpaw no mmoro da {max}.', other: 'Mma deɛ wobɛpaw no mmoro nna {max}.' },
  reversed: 'Awieeɛ da no di mfiaseɛ da no anim.',
  unavailable: 'Da bi a worentumi mpaw ka ho.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Paw berɛ',
  clear: 'Yi firi mu',
  timeList: 'Mmerɛ',
  rangeUnderflow: 'Paw {min} anaa deɛ ɛdi akyire.',
  rangeOverflow: 'Paw {max} anaa deɛ ɛdi anim.',
  unavailable: 'Worentumi mpaw saa berɛ yi.',
  now: 'Seesei',
  apply: 'Fa di dwuma',
  cancel: 'Twa mu',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Paw berɛ',
  startTime: 'Mfiaseɛ berɛ',
  endTime: 'Awieeɛ berɛ',
  apply: 'Fa di dwuma',
  cancel: 'Twa mu',
  clear: 'Yi firi mu',
  now: 'Seesei',
  presets: 'Deɛ wɔahyehyɛ dada',
  rangeUnderflow: 'Paw {min} anaa deɛ ɛdi akyire.',
  rangeOverflow: 'Paw {max} anaa deɛ ɛdi anim.',
  unavailable: 'Worentumi mpaw saa berɛ yi.',
});
