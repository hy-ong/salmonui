// Lower Sorbian text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Pjerwjejšny mjasec',
  nextMonth: 'Pśiducy mjasec',
  previousYear: 'Pjerwjejšne lěto',
  nextYear: 'Pśiduce lěto',
  previousDecade: 'Pjerwjejšny lětźasetk',
  nextDecade: 'Pśiducy lětźasetk',
  today: 'Źinsa',
  quarterLabel: '{quarter}. kwartal',
  weekNumber: 'Tyź.',
  weekNumberHeader: 'Tyźeń',
  weekNumberLabel: 'Tyźeń {week}',
  rangeStartSelected: 'Wubrany zachopny datum: {date}',
  rangeEndSelected: 'Wubrany kóńcny datum: {date}',
  selectedRange: { one: '{start} – {end}, {count} źeń', two: '{start} – {end}, {count} dnja', few: '{start} – {end}, {count} dny', other: '{start} – {end}, {count} dnjow' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'llll',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'źź',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'dop.',
  yearLabel: 'lěto',
  quarterLabel: 'kwartal',
  monthLabel: 'mjasec',
  weekLabel: 'tyźeń',
  dayLabel: 'źeń',
  hourLabel: 'góźina',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'dopołdnja/wótpołdnja',
  empty: 'Prozne',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum wubraś',
  chooseDateTime: 'Datum a cas wubraś',
  clear: 'Wuprozniś',
  close: 'Zacyniś',
  time: 'Cas',
  timeList: 'Case',
  rangeUnderflow: 'Wubjeŕśo {min} abo pózdźej.',
  rangeOverflow: 'Wubjeŕśo {max} abo jěsnjej.',
  unavailable: 'Toś ten datum njejo k dispoziciji.',
  now: 'Něnto',
  apply: 'Nałožyś',
  cancel: 'Pśetergnuś',
  presets: 'Pśeddefiněrowane nastajenja',
  removeDate: 'Wótwónoźeś: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Datowy wobceŕk wubraś',
  startDate: 'Zachopny datum',
  endDate: 'Kóńcny datum',
  startTime: 'Zachopny cas',
  endTime: 'Kóńcny cas',
  presets: 'Pśeddefiněrowane wobceŕki',
  apply: 'Nałožyś',
  cancel: 'Pśetergnuś',
  clear: 'Wuprozniś',
  selectedDays: { one: '{count} źeń', two: '{count} dnja', few: '{count} dny', other: '{count} dnjow' },
  noRange: 'Žeden wobceŕk njejo wubrany',
  rangeUnderflow: 'Wubjeŕśo {min} abo pózdźej.',
  rangeOverflow: 'Wubjeŕśo {max} abo jěsnjej.',
  tooShort: { one: 'Wubjeŕśo nanejmjenjej {min} źeń.', two: 'Wubjeŕśo nanejmjenjej {min} dnja.', few: 'Wubjeŕśo nanejmjenjej {min} dny.', other: 'Wubjeŕśo nanejmjenjej {min} dnjow.' },
  tooLong: { one: 'Wubjeŕśo maksimalnje {max} źeń.', two: 'Wubjeŕśo maksimalnje {max} dnja.', few: 'Wubjeŕśo maksimalnje {max} dny.', other: 'Wubjeŕśo maksimalnje {max} dnjow.' },
  reversed: 'Kóńcny datum jo pśed zachopnym datumom.',
  unavailable: 'Wobceŕk wopśimujo datum, kótaryž njejo k dispoziciji.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Cas wubraś',
  clear: 'Wuprozniś',
  timeList: 'Case',
  rangeUnderflow: 'Wubjeŕśo {min} abo pózdźej.',
  rangeOverflow: 'Wubjeŕśo {max} abo jěsnjej.',
  unavailable: 'Toś ten cas njejo k dispoziciji.',
  now: 'Něnto',
  apply: 'Nałožyś',
  cancel: 'Pśetergnuś',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Cas wubraś',
  startTime: 'Zachopny cas',
  endTime: 'Kóńcny cas',
  apply: 'Nałožyś',
  cancel: 'Pśetergnuś',
  clear: 'Wuprozniś',
  now: 'Něnto',
  presets: 'Pśeddefiněrowane wobceŕki',
  rangeUnderflow: 'Wubjeŕśo {min} abo pózdźej.',
  rangeOverflow: 'Wubjeŕśo {max} abo jěsnjej.',
  unavailable: 'Toś ten cas njejo k dispoziciji.',
});
