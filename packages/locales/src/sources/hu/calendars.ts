// Hungarian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Előző hónap',
  nextMonth: 'Következő hónap',
  previousYear: 'Előző év',
  nextYear: 'Következő év',
  previousDecade: 'Előző évtized',
  nextDecade: 'Következő évtized',
  today: 'Ma',
  quarterLabel: '{quarter}. negyedév',
  weekNumber: 'Hét',
  weekNumberHeader: 'Hét',
  weekNumberLabel: '{week}. hét',
  rangeStartSelected: 'Kiválasztott kezdő dátum: {date}',
  rangeEndSelected: 'Kiválasztott záró dátum: {date}',
  selectedRange: '{start} – {end}, {count} nap',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'éééé',
  monthPlaceholder: 'hh',
  dayPlaceholder: 'nn',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'de.',
  yearLabel: 'év',
  monthLabel: 'hónap',
  dayLabel: 'nap',
  hourLabel: 'óra',
  minuteLabel: 'perc',
  secondLabel: 'másodperc',
  dayPeriodLabel: 'de./du.',
  empty: 'Üres',
});

// Formatted Hungarian dates may end in a period: none follows {min} or {max}.
export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Dátum kiválasztása',
  chooseDateTime: 'Dátum és idő kiválasztása',
  clear: 'Törlés',
  close: 'Bezárás',
  time: 'Idő',
  timeList: 'Időpontok',
  rangeUnderflow: 'Legkorábbi választható érték: {min}',
  rangeOverflow: 'Legkésőbbi választható érték: {max}',
  unavailable: 'Ez a dátum nem választható.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Dátumtartomány kiválasztása',
  startDate: 'Kezdő dátum',
  endDate: 'Záró dátum',
  presets: 'Előre megadott tartományok',
  apply: 'Alkalmaz',
  cancel: 'Mégse',
  clear: 'Törlés',
  selectedDays: '{count} nap',
  noRange: 'Nincs kiválasztott tartomány',
  rangeUnderflow: 'Legkorábbi választható érték: {min}',
  rangeOverflow: 'Legkésőbbi választható érték: {max}',
  tooShort: 'Válasszon ki legalább {min} napot.',
  tooLong: 'Legfeljebb {max} napot válasszon ki.',
  reversed: 'A záró dátum korábbi a kezdő dátumnál.',
  unavailable: 'A tartomány nem választható dátumot tartalmaz.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Időpont kiválasztása',
  clear: 'Törlés',
  timeList: 'Időpontok',
  rangeUnderflow: 'Legkorábbi választható időpont: {min}',
  rangeOverflow: 'Legkésőbbi választható időpont: {max}',
  unavailable: 'Ez az időpont nem választható.',
});
