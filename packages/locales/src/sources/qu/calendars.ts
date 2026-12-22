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
  monthPlaceholder: 'kk',
  dayPlaceholder: 'pp',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a.m.',
  yearLabel: 'wata',
  monthLabel: 'killa',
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
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Qallariy punchawta tukukuy punchawta akllay',
  startDate: 'Qallariy punchaw',
  endDate: 'Tukukuy punchaw',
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
});
