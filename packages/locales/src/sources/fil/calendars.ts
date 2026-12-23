// Filipino text of the @salmonui/calendars families.
// `one` covers most numbers (0, 1, 2, 3, 5, 7, ...); the others take the linker "na".

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Nakaraang buwan',
  nextMonth: 'Susunod na buwan',
  previousYear: 'Nakaraang taon',
  nextYear: 'Susunod na taon',
  previousDecade: 'Nakaraang dekada',
  nextDecade: 'Susunod na dekada',
  today: 'Ngayong araw',
  quarterLabel: 'Q{quarter}',
  weekNumber: 'Lgg',
  weekNumberHeader: 'Linggo',
  weekNumberLabel: 'Linggo {week}',
  rangeStartSelected: 'Napili ang {date} bilang petsa ng simula',
  rangeEndSelected: 'Napili ang {date} bilang petsa ng pagtatapos',
  selectedRange: { one: '{start} hanggang {end}, {count} araw', other: '{start} hanggang {end}, {count} na araw' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  // Filipino software writes dates as mm/dd/yyyy, with the English letters.
  yearPlaceholder: 'yyyy',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'taon',
  quarterLabel: 'quarter',
  monthLabel: 'buwan',
  weekLabel: 'linggo',
  dayLabel: 'araw',
  hourLabel: 'oras',
  minuteLabel: 'minuto',
  secondLabel: 'segundo',
  dayPeriodLabel: 'AM/PM',
  empty: 'Walang laman',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pumili ng petsa',
  chooseDateTime: 'Pumili ng petsa at oras',
  clear: 'I-clear',
  close: 'Isara',
  time: 'Oras',
  timeList: 'Mga oras',
  rangeUnderflow: 'Pumili ng {min} o mas huli.',
  rangeOverflow: 'Pumili ng {max} o mas maaga.',
  unavailable: 'Hindi available ang petsang ito.',
  now: 'Ngayon',
  apply: 'Ilapat',
  cancel: 'Kanselahin',
  presets: 'Mga preset',
  removeDate: 'Alisin ang {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pumili ng hanay ng petsa',
  startDate: 'Petsa ng simula',
  endDate: 'Petsa ng pagtatapos',
  startTime: 'Oras ng simula',
  endTime: 'Oras ng pagtatapos',
  presets: 'Mga preset',
  apply: 'Ilapat',
  cancel: 'Kanselahin',
  clear: 'I-clear',
  selectedDays: { one: '{count} araw', other: '{count} na araw' },
  noRange: 'Walang napiling hanay',
  rangeUnderflow: 'Pumili ng {min} o mas huli.',
  rangeOverflow: 'Pumili ng {max} o mas maaga.',
  tooShort: { one: 'Pumili ng hindi bababa sa {min} araw.', other: 'Pumili ng hindi bababa sa {min} na araw.' },
  tooLong: { one: 'Pumili ng hindi hihigit sa {max} araw.', other: 'Pumili ng hindi hihigit sa {max} na araw.' },
  reversed: 'Mas maaga ang petsa ng pagtatapos kaysa sa petsa ng simula.',
  unavailable: 'May petsang hindi available sa hanay.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pumili ng oras',
  clear: 'I-clear',
  timeList: 'Mga oras',
  rangeUnderflow: 'Pumili ng {min} o mas huli.',
  rangeOverflow: 'Pumili ng {max} o mas maaga.',
  unavailable: 'Hindi available ang oras na ito.',
  now: 'Ngayon',
  apply: 'Ilapat',
  cancel: 'Kanselahin',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pumili ng oras',
  startTime: 'Oras ng simula',
  endTime: 'Oras ng pagtatapos',
  apply: 'Ilapat',
  cancel: 'Kanselahin',
  clear: 'I-clear',
  now: 'Ngayon',
  presets: 'Mga preset',
  rangeUnderflow: 'Pumili ng {min} o mas huli.',
  rangeOverflow: 'Pumili ng {max} o mas maaga.',
  unavailable: 'Hindi available ang oras na ito.',
});
