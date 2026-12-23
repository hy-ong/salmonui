// Upper Sorbian text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Předchadny měsac',
  nextMonth: 'Přichodny měsac',
  previousYear: 'Předchadne lěto',
  nextYear: 'Přichodne lěto',
  previousDecade: 'Předchadne lětdźesatk',
  nextDecade: 'Přichodne lětdźesatk',
  today: 'Dźensa',
  quarterLabel: '{quarter}. kwartal',
  weekNumber: 'Tydź.',
  weekNumberHeader: 'Tydźeń',
  weekNumberLabel: '{week}. tydźeń',
  rangeStartSelected: 'Spočatny datum: {date}',
  rangeEndSelected: 'Kónčny datum: {date}',
  selectedRange: {
    one: '{start} – {end}, {count} dźeń',
    two: '{start} – {end}, {count} dnjej',
    few: '{start} – {end}, {count} dny',
    other: '{start} – {end}, {count} dnjow',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'llll',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'dop.',
  yearLabel: 'lěto',
  quarterLabel: 'kwartal',
  monthLabel: 'měsac',
  weekLabel: 'tydźeń',
  dayLabel: 'dźeń',
  hourLabel: 'hodźina',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'dopołdnja/popołdnju',
  empty: 'Prózdne',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum wubrać',
  chooseDateTime: 'Datum a čas wubrać',
  clear: 'Wuprózdnić',
  close: 'Začinić',
  time: 'Čas',
  timeList: 'Časy',
  rangeUnderflow: 'Najzažniša dowolena hódnota: {min}.',
  rangeOverflow: 'Najpozdźiša dowolena hódnota: {max}.',
  unavailable: 'Tutón datum k dispoziciji njesteji.',
  now: 'Nětko',
  apply: 'Nałožić',
  cancel: 'Přetorhnyć',
  presets: 'Předdefinowane wobłuki',
  removeDate: 'Wotstronić: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Datumowy wobłuk wubrać',
  startDate: 'Spočatny datum',
  endDate: 'Kónčny datum',
  startTime: 'Spočatny čas',
  endTime: 'Kónčny čas',
  presets: 'Předdefinowane wobłuki',
  apply: 'Nałožić',
  cancel: 'Přetorhnyć',
  clear: 'Wuprózdnić',
  selectedDays: { one: '{count} dźeń', two: '{count} dnjej', few: '{count} dny', other: '{count} dnjow' },
  noRange: 'Žadyn wobłuk wubrany',
  rangeUnderflow: 'Najzažniša dowolena hódnota: {min}.',
  rangeOverflow: 'Najpozdźiša dowolena hódnota: {max}.',
  tooShort: {
    one: 'Wubjerće znajmjeńša {min} dźeń.',
    two: 'Wubjerće znajmjeńša {min} dnjej.',
    few: 'Wubjerće znajmjeńša {min} dny.',
    other: 'Wubjerće znajmjeńša {min} dnjow.',
  },
  tooLong: {
    one: 'Wubjerće maksimalnje {max} dźeń.',
    two: 'Wubjerće maksimalnje {max} dnjej.',
    few: 'Wubjerće maksimalnje {max} dny.',
    other: 'Wubjerće maksimalnje {max} dnjow.',
  },
  reversed: 'Kónčny datum je před spočatnym datumom.',
  unavailable: 'Wobłuk wobsahuje datum, kotryž k dispoziciji njesteji.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Čas wubrać',
  clear: 'Wuprózdnić',
  timeList: 'Časy',
  rangeUnderflow: 'Najzažniša dowolena hódnota: {min}.',
  rangeOverflow: 'Najpozdźiša dowolena hódnota: {max}.',
  unavailable: 'Tutón čas k dispoziciji njesteji.',
  now: 'Nětko',
  apply: 'Nałožić',
  cancel: 'Přetorhnyć',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Čas wubrać',
  startTime: 'Spočatny čas',
  endTime: 'Kónčny čas',
  apply: 'Nałožić',
  cancel: 'Přetorhnyć',
  clear: 'Wuprózdnić',
  now: 'Nětko',
  presets: 'Předdefinowane wobłuki',
  rangeUnderflow: 'Najzažniša dowolena hódnota: {min}.',
  rangeOverflow: 'Najpozdźiša dowolena hódnota: {max}.',
  unavailable: 'Tutón čas k dispoziciji njesteji.',
});
