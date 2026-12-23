// Quechua text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ñawpaq killa',
  nextMonth: 'Qatiq killa',
  previousYear: 'Ñawpaq wata',
  nextYear: 'Qatiq wata',
  previousDecade: 'Ñawpaq chunka wata',
  nextDecade: 'Qatiq chunka wata',
  today: 'Kunan punchaw',
  quarterLabel: 'Kimsa killa {quarter}',
  weekNumber: 'Sim.',
  weekNumberHeader: 'Simana',
  weekNumberLabel: 'Simana {week}',
  rangeStartSelected: 'Qallariy punchaw akllasqa: {date}',
  rangeEndSelected: 'Tukukuy punchaw akllasqa: {date}',
  selectedRange: '{start} – {end}, {count} punchaw',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'wwww',
  quarterPlaceholder: '–',
  monthPlaceholder: 'kk',
  weekPlaceholder: '––',
  dayPlaceholder: 'pp',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a.m.',
  yearLabel: 'wata',
  quarterLabel: 'trimestral nisqa',
  monthLabel: 'killa',
  weekLabel: 'simana',
  dayLabel: 'punchaw',
  hourLabel: 'ura',
  minuteLabel: 'minutu',
  secondLabel: 'segundu',
  dayPeriodLabel: 'a.m./p.m.',
  empty: 'Chusaq',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Punchawta akllay',
  chooseDateTime: 'Punchawta urata akllay',
  clear: 'Pichay',
  close: 'Wichqay',
  time: 'Ura',
  timeList: 'Urakuna',
  rangeUnderflow: '{min} utaq aswan qipa kaqta akllay.',
  rangeOverflow: '{max} utaq aswan ñawpaq kaqta akllay.',
  unavailable: 'Kay punchawtaqa manam akllayta atikunchu.',
  now: 'Kunan',
  apply: 'Churay',
  cancel: 'Saqiy',
  presets: 'Wakichisqa akllanakuna',
  removeDate: 'Hurquy: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Qallariy punchawta tukukuy punchawta akllay',
  startDate: 'Qallariy punchaw',
  endDate: 'Tukukuy punchaw',
  startTime: 'Qallariy pacha',
  endTime: 'Tukukuy pacha',
  presets: 'Wakichisqa akllanakuna',
  apply: 'Churay',
  cancel: 'Saqiy',
  clear: 'Pichay',
  selectedDays: '{count} punchaw',
  noRange: 'Manam punchawkuna akllasqachu',
  rangeUnderflow: '{min} utaq aswan qipa kaqta akllay.',
  rangeOverflow: '{max} utaq aswan ñawpaq kaqta akllay.',
  tooShort: '{min} utaq aswan achka punchawta akllay.',
  tooLong: '{max} utaq aswan pisi punchawta akllay.',
  reversed: 'Tukukuy punchawqa qallariy punchawpa ñawpaqninpim kachkan.',
  unavailable: 'Akllasqa punchawkunapiqa mana akllay atina punchawmi kachkan.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Urata akllay',
  clear: 'Pichay',
  timeList: 'Urakuna',
  rangeUnderflow: '{min} utaq aswan qipa kaqta akllay.',
  rangeOverflow: '{max} utaq aswan ñawpaq kaqta akllay.',
  unavailable: 'Kay urataqa manam akllayta atikunchu.',
  now: 'Kunan',
  apply: 'Churay',
  cancel: 'Saqiy',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Urata akllay',
  startTime: 'Qallariy pacha',
  endTime: 'Tukukuy pacha',
  apply: 'Churay',
  cancel: 'Saqiy',
  clear: 'Pichay',
  now: 'Kunan',
  presets: 'Wakichisqa akllanakuna',
  rangeUnderflow: '{min} utaq aswan qipa kaqta akllay.',
  rangeOverflow: '{max} utaq aswan ñawpaq kaqta akllay.',
  unavailable: 'Kay urataqa manam akllayta atikunchu.',
});
