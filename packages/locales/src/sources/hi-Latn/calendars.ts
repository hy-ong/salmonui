// Hindi (Latin script) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Pichhla mahina',
  nextMonth: 'Agla mahina',
  previousYear: 'Pichhla saal',
  nextYear: 'Agla saal',
  previousDecade: 'Pichhla dashak',
  nextDecade: 'Agla dashak',
  today: 'Aaj',
  quarterLabel: 'Timaahi {quarter}',
  weekNumber: 'Hf.',
  weekNumberHeader: 'Hafta',
  weekNumberLabel: 'Hafta {week}',
  rangeStartSelected: 'Shuru ki tareekh chuni gayi: {date}',
  rangeEndSelected: 'Aakhri tareekh chuni gayi: {date}',
  selectedRange: '{start} se {end} tak, {count} din',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'yyyy',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'saal',
  quarterLabel: 'timaahi',
  monthLabel: 'mahina',
  weekLabel: 'hafta',
  dayLabel: 'din',
  hourLabel: 'ghanta',
  minuteLabel: 'minute',
  secondLabel: 'second',
  dayPeriodLabel: 'AM/PM',
  empty: 'Khaali',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tareekh chunein',
  chooseDateTime: 'Tareekh aur samay chunein',
  clear: 'Clear karein',
  close: 'Band karein',
  time: 'Samay',
  timeList: 'Samay ki list',
  rangeUnderflow: '{min} ya uske baad ki value chunein.',
  rangeOverflow: '{max} ya usse pehle ki value chunein.',
  unavailable: 'Yeh tareekh available nahin hai.',
  now: 'Abhi',
  apply: 'Lagu karein',
  cancel: 'Cancel karein',
  presets: 'Pehle se tay options',
  removeDate: 'Hataayein: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Date range chunein',
  startDate: 'Shuru ki tareekh',
  endDate: 'Aakhri tareekh',
  startTime: 'Shuru ka samay',
  endTime: 'Aakhri samay',
  presets: 'Pehle se tay ranges',
  apply: 'Lagu karein',
  cancel: 'Cancel karein',
  clear: 'Clear karein',
  selectedDays: '{count} din',
  noRange: 'Koi range nahin chuni gayi',
  rangeUnderflow: '{min} ya uske baad ki tareekh chunein.',
  rangeOverflow: '{max} ya usse pehle ki tareekh chunein.',
  tooShort: 'Kam se kam {min} din chunein.',
  tooLong: 'Zyada se zyada {max} din chunein.',
  reversed: 'Aakhri tareekh shuru ki tareekh se pehle hai.',
  unavailable: 'Is range mein ek aisi tareekh hai jo available nahin hai.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Samay chunein',
  clear: 'Clear karein',
  timeList: 'Samay ki list',
  rangeUnderflow: '{min} ya uske baad ka samay chunein.',
  rangeOverflow: '{max} ya usse pehle ka samay chunein.',
  unavailable: 'Yeh samay available nahin hai.',
  now: 'Abhi',
  apply: 'Lagu karein',
  cancel: 'Cancel karein',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Samay chunein',
  startTime: 'Shuru ka samay',
  endTime: 'Aakhri samay',
  apply: 'Lagu karein',
  cancel: 'Cancel karein',
  clear: 'Clear karein',
  now: 'Abhi',
  presets: 'Pehle se tay ranges',
  rangeUnderflow: '{min} ya uske baad ka samay chunein.',
  rangeOverflow: '{max} ya usse pehle ka samay chunein.',
  unavailable: 'Yeh samay available nahin hai.',
});
