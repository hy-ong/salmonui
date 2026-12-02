// Swiss German text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Vorige Monet',
  nextMonth: 'Nöchschte Monet',
  previousYear: 'Vorigs Jaar',
  nextYear: 'Nöchschts Jaar',
  previousDecade: 'Vorigs Jaarzähnt',
  nextDecade: 'Nöchschts Jaarzähnt',
  today: 'Hüt',
  weekNumber: 'KW',
  weekNumberHeader: 'Wuche',
  weekNumberLabel: 'Wuche {week}',
  rangeStartSelected: 'Aafangsdatum uusgwäält: {date}',
  selectedRange: { one: '{start} bis {end}, {count} Tag', other: '{start} bis {end}, {count} Täg' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'JJJJ',
  monthPlaceholder: 'MM',
  dayPlaceholder: 'TT',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'vorm.',
  yearLabel: 'Jaar',
  monthLabel: 'Monet',
  dayLabel: 'Tag',
  hourLabel: 'Schtund',
  minuteLabel: 'Minuute',
  secondLabel: 'Sekunde',
  dayPeriodLabel: 'vorm./nam.',
  empty: 'Läär',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum uuswääle',
  chooseDateTime: 'Datum und Ziit uuswääle',
  clear: 'Lösche',
  close: 'Schliesse',
  time: 'Ziit',
  timeList: 'Ziite',
  rangeUnderflow: 'Wääl {min} oder spööter.',
  rangeOverflow: 'Wääl {max} oder früener.',
  unavailable: 'Das Datum isch nöd verfüegbar.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Ziitruum uuswääle',
  startDate: 'Aafangsdatum',
  endDate: 'Änddatum',
  presets: 'Vorlage',
  apply: 'Übernää',
  cancel: 'Abbräche',
  clear: 'Lösche',
  selectedDays: { one: '{count} Tag', other: '{count} Täg' },
  noRange: 'Kein Ziitruum uusgwäält',
  rangeUnderflow: 'Wääl {min} oder spööter.',
  rangeOverflow: 'Wääl {max} oder früener.',
  tooShort: { one: 'Wääl mindeschtens {min} Tag.', other: 'Wääl mindeschtens {min} Täg.' },
  tooLong: { one: 'Wääl höchschtens {max} Tag.', other: 'Wääl höchschtens {max} Täg.' },
  reversed: 'S Änddatum isch vor em Aafangsdatum.',
  unavailable: 'Im Ziitruum hät s es Datum, wo nöd verfüegbar isch.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Ziit uuswääle',
  clear: 'Lösche',
  timeList: 'Ziite',
  rangeUnderflow: 'Wääl {min} oder spööter.',
  rangeOverflow: 'Wääl {max} oder früener.',
  unavailable: 'Die Ziit isch nöd verfüegbar.',
});
