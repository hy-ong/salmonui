// Welsh text of the @salmonui/calendars families. A noun after a number is
// singular and mutates after some numbers ("2 ddiwrnod").
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Y mis blaenorol',
  nextMonth: 'Y mis nesaf',
  previousYear: 'Y flwyddyn flaenorol',
  nextYear: 'Y flwyddyn nesaf',
  previousDecade: 'Y degawd blaenorol',
  nextDecade: 'Y degawd nesaf',
  today: 'Heddiw',
  quarterLabel: 'Ch{quarter}',
  weekNumber: 'Wyth.',
  weekNumberHeader: 'Wythnos',
  weekNumberLabel: 'Wythnos {week}',
  rangeStartSelected: 'Dyddiad dechrau a ddewiswyd: {date}',
  rangeEndSelected: 'Dyddiad gorffen a ddewiswyd: {date}',
  selectedRange: {
    zero: '{start} – {end}, {count} diwrnod',
    one: '{start} – {end}, {count} diwrnod',
    two: '{start} – {end}, {count} ddiwrnod',
    few: '{start} – {end}, {count} diwrnod',
    many: '{start} – {end}, {count} diwrnod',
    other: '{start} – {end}, {count} diwrnod',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'bbbb',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR formats Welsh times with AM and PM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'blwyddyn',
  quarterLabel: 'chwarter',
  monthLabel: 'mis',
  weekLabel: 'wythnos',
  dayLabel: 'diwrnod',
  hourLabel: 'awr',
  minuteLabel: 'munud',
  secondLabel: 'eiliad',
  dayPeriodLabel: 'AM/PM',
  empty: 'Gwag',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Dewis dyddiad',
  chooseDateTime: 'Dewis dyddiad ac amser',
  clear: 'Clirio',
  close: 'Cau',
  time: 'Amser',
  timeList: 'Amseroedd',
  rangeUnderflow: 'Y cynharaf a ganiateir: {min}.',
  rangeOverflow: 'Y diweddaraf a ganiateir: {max}.',
  unavailable: 'Nid yw’r dyddiad hwn ar gael.',
  now: 'Nawr',
  apply: 'Rhoi ar waith',
  cancel: 'Canslo',
  presets: 'Dewisiadau parod',
  removeDate: 'Tynnu {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Dewis ystod dyddiadau',
  startDate: 'Dyddiad dechrau',
  endDate: 'Dyddiad gorffen',
  startTime: 'Amser dechrau',
  endTime: 'Amser gorffen',
  presets: 'Ystodau parod',
  apply: 'Rhoi ar waith',
  cancel: 'Canslo',
  clear: 'Clirio',
  selectedDays: { zero: '{count} diwrnod', one: '{count} diwrnod', two: '{count} ddiwrnod', few: '{count} diwrnod', many: '{count} diwrnod', other: '{count} diwrnod' },
  noRange: 'Dim ystod wedi’i dewis',
  rangeUnderflow: 'Y dyddiad cynharaf a ganiateir: {min}.',
  rangeOverflow: 'Y dyddiad diweddaraf a ganiateir: {max}.',
  tooShort: {
    zero: 'Dewiswch o leiaf {min} diwrnod.',
    one: 'Dewiswch o leiaf {min} diwrnod.',
    two: 'Dewiswch o leiaf {min} ddiwrnod.',
    few: 'Dewiswch o leiaf {min} diwrnod.',
    many: 'Dewiswch o leiaf {min} diwrnod.',
    other: 'Dewiswch o leiaf {min} diwrnod.',
  },
  tooLong: {
    zero: 'Dewiswch uchafswm o {max} diwrnod.',
    one: 'Dewiswch uchafswm o {max} diwrnod.',
    two: 'Dewiswch uchafswm o {max} ddiwrnod.',
    few: 'Dewiswch uchafswm o {max} diwrnod.',
    many: 'Dewiswch uchafswm o {max} diwrnod.',
    other: 'Dewiswch uchafswm o {max} diwrnod.',
  },
  reversed: 'Mae’r dyddiad gorffen cyn y dyddiad dechrau.',
  unavailable: 'Mae’r ystod yn cynnwys dyddiad nad yw ar gael.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Dewis amser',
  clear: 'Clirio',
  timeList: 'Amseroedd',
  rangeUnderflow: 'Yr amser cynharaf a ganiateir: {min}.',
  rangeOverflow: 'Yr amser diweddaraf a ganiateir: {max}.',
  unavailable: 'Nid yw’r amser hwn ar gael.',
  now: 'Nawr',
  apply: 'Rhoi ar waith',
  cancel: 'Canslo',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Dewis amser',
  startTime: 'Amser dechrau',
  endTime: 'Amser gorffen',
  apply: 'Rhoi ar waith',
  cancel: 'Canslo',
  clear: 'Clirio',
  now: 'Nawr',
  presets: 'Ystodau parod',
  rangeUnderflow: 'Yr amser cynharaf a ganiateir: {min}.',
  rangeOverflow: 'Yr amser diweddaraf a ganiateir: {max}.',
  unavailable: 'Nid yw’r amser hwn ar gael.',
});
