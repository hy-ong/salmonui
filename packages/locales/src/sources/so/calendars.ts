// Somali text of the @salmonui/calendars families. The placeholders are the
// first letters of sannad (year), bil (month) and maalin (day).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Bishii hore',
  nextMonth: 'Bisha xigta',
  previousYear: 'Sannadkii hore',
  nextYear: 'Sannadka xiga',
  previousDecade: 'Tobankii sano ee hore',
  nextDecade: 'Tobanka sano ee xiga',
  today: 'Maanta',
  quarterLabel: 'R{quarter}',
  weekNumber: 'Tdb',
  weekNumberHeader: 'Toddobaad',
  weekNumberLabel: 'Toddobaadka {week}',
  rangeStartSelected: 'Taariikhda bilowga ee la doortay: {date}',
  rangeEndSelected: 'Taariikhda dhammaadka ee la doortay: {date}',
  selectedRange: { one: '{start} ilaa {end}, {count} maalin', other: '{start} ilaa {end}, {count} maalmood' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  quarterPlaceholder: '–',
  monthPlaceholder: 'bb',
  weekPlaceholder: '––',
  dayPlaceholder: 'mm',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'GH',
  yearLabel: 'sannad',
  quarterLabel: 'rubuc',
  monthLabel: 'bil',
  weekLabel: 'toddobaad',
  dayLabel: 'maalin',
  hourLabel: 'saacad',
  minuteLabel: 'daqiiqad',
  secondLabel: 'ilbiriqsi',
  dayPeriodLabel: 'GH/GD',
  empty: 'Maran',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Dooro taariikhda',
  chooseDateTime: 'Dooro taariikhda iyo waqtiga',
  clear: 'Nadiifi',
  close: 'Xir',
  time: 'Waqti',
  timeList: 'Waqtiyada',
  rangeUnderflow: 'Dooro {min} ama wixii ka dambeeya.',
  rangeOverflow: 'Dooro {max} ama wixii ka horreeya.',
  unavailable: 'Taariikhdan lama dooran karo.',
  now: 'Hadda',
  apply: 'Dhaqangeli',
  cancel: 'Baaji',
  presets: 'Doorashooyin diyaarsan',
  removeDate: 'Ka saar: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Dooro muddada',
  startDate: 'Taariikhda bilowga',
  endDate: 'Taariikhda dhammaadka',
  startTime: 'Wakhtiga bilowga',
  endTime: 'Wakhtiga dhammaadka',
  presets: 'Muddooyin diyaarsan',
  apply: 'Dhaqangeli',
  cancel: 'Baaji',
  clear: 'Nadiifi',
  selectedDays: { one: '{count} maalin', other: '{count} maalmood' },
  noRange: 'Muddo lama dooran',
  rangeUnderflow: 'Dooro {min} ama wixii ka dambeeya.',
  rangeOverflow: 'Dooro {max} ama wixii ka horreeya.',
  tooShort: { one: 'Dooro ugu yaraan {min} maalin.', other: 'Dooro ugu yaraan {min} maalmood.' },
  tooLong: { one: 'Dooro ugu badnaan {max} maalin.', other: 'Dooro ugu badnaan {max} maalmood.' },
  reversed: 'Taariikhda dhammaadka waxay ka horraysaa taariikhda bilowga.',
  unavailable: 'Muddada waxaa ku jirta taariikh aan la dooran karin.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Dooro waqtiga',
  clear: 'Nadiifi',
  timeList: 'Waqtiyada',
  rangeUnderflow: 'Dooro {min} ama wixii ka dambeeya.',
  rangeOverflow: 'Dooro {max} ama wixii ka horreeya.',
  unavailable: 'Waqtigan lama dooran karo.',
  now: 'Hadda',
  apply: 'Dhaqangeli',
  cancel: 'Baaji',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Dooro waqtiga',
  startTime: 'Wakhtiga bilowga',
  endTime: 'Wakhtiga dhammaadka',
  apply: 'Dhaqangeli',
  cancel: 'Baaji',
  clear: 'Nadiifi',
  now: 'Hadda',
  presets: 'Muddooyin diyaarsan',
  rangeUnderflow: 'Dooro {min} ama wixii ka dambeeya.',
  rangeOverflow: 'Dooro {max} ama wixii ka horreeya.',
  unavailable: 'Waqtigan lama dooran karo.',
});
