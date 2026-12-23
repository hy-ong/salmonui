// Albanian text of the @salmonui/calendars families. The placeholders are the
// first letters of vit (year), muaj (month) and ditë (day). "Ditë" is the same
// in both numbers.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Muaji i mëparshëm',
  nextMonth: 'Muaji tjetër',
  previousYear: 'Viti i mëparshëm',
  nextYear: 'Viti tjetër',
  previousDecade: 'Dhjetëvjeçari i mëparshëm',
  nextDecade: 'Dhjetëvjeçari tjetër',
  today: 'Sot',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Jv',
  weekNumberHeader: 'Java',
  weekNumberLabel: 'Java {week}',
  rangeStartSelected: 'Data e zgjedhur e fillimit: {date}',
  rangeEndSelected: 'Data e zgjedhur e mbarimit: {date}',
  selectedRange: 'nga {start} deri më {end}, {count} ditë',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'vvvv',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'p.d.',
  yearLabel: 'viti',
  quarterLabel: 'tremujori',
  monthLabel: 'muaji',
  weekLabel: 'java',
  dayLabel: 'dita',
  hourLabel: 'ora',
  minuteLabel: 'minuta',
  secondLabel: 'sekonda',
  dayPeriodLabel: 'paradite/pasdite',
  empty: 'Bosh',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Zgjidh datën',
  chooseDateTime: 'Zgjidh datën dhe orën',
  clear: 'Pastro',
  close: 'Mbyll',
  time: 'Ora',
  timeList: 'Oraret',
  rangeUnderflow: 'Zgjidhni {min} ose më vonë.',
  rangeOverflow: 'Zgjidhni {max} ose më herët.',
  unavailable: 'Kjo datë nuk është e disponueshme.',
  now: 'Tani',
  apply: 'Zbato',
  cancel: 'Anulo',
  presets: 'Zgjedhje të gatshme',
  removeDate: 'Hiq: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Zgjidh periudhën',
  startDate: 'Data e fillimit',
  endDate: 'Data e mbarimit',
  startTime: 'Ora e fillimit',
  endTime: 'Ora e mbarimit',
  presets: 'Periudha të gatshme',
  apply: 'Zbato',
  cancel: 'Anulo',
  clear: 'Pastro',
  selectedDays: '{count} ditë',
  noRange: 'Nuk është zgjedhur asnjë periudhë',
  rangeUnderflow: 'Zgjidhni {min} ose më vonë.',
  rangeOverflow: 'Zgjidhni {max} ose më herët.',
  tooShort: 'Zgjidhni të paktën {min} ditë.',
  tooLong: 'Zgjidhni jo më shumë se {max} ditë.',
  reversed: 'Data e mbarimit është para datës së fillimit.',
  unavailable: 'Periudha përfshin një datë që nuk është e disponueshme.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Zgjidh orën',
  clear: 'Pastro',
  timeList: 'Oraret',
  rangeUnderflow: 'Zgjidhni {min} ose më vonë.',
  rangeOverflow: 'Zgjidhni {max} ose më herët.',
  unavailable: 'Kjo orë nuk është e disponueshme.',
  now: 'Tani',
  apply: 'Zbato',
  cancel: 'Anulo',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Zgjidh orën',
  startTime: 'Ora e fillimit',
  endTime: 'Ora e mbarimit',
  apply: 'Zbato',
  cancel: 'Anulo',
  clear: 'Pastro',
  now: 'Tani',
  presets: 'Periudha të gatshme',
  rangeUnderflow: 'Zgjidhni {min} ose më vonë.',
  rangeOverflow: 'Zgjidhni {max} ose më herët.',
  unavailable: 'Kjo orë nuk është e disponueshme.',
});
