// Interlingue (Occidental) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mensu precedent',
  nextMonth: 'Mensu sequent',
  previousYear: 'Annu precedent',
  nextYear: 'Annu sequent',
  previousDecade: 'Decennie precedent',
  nextDecade: 'Decennie sequent',
  today: 'Hodie',
  weekNumber: 'Sem',
  weekNumberHeader: 'Semane',
  weekNumberLabel: 'Semane {week}',
  rangeStartSelected: 'Date de comense: {date}',
  selectedRange: { one: '{start} til {end}, {count} die', other: '{start} til {end}, {count} dies' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'annu',
  monthLabel: 'mensu',
  dayLabel: 'die',
  hourLabel: 'hor',
  minuteLabel: 'minute',
  secondLabel: 'seconde',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vacui',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Selecter un date',
  chooseDateTime: 'Selecter date e hor',
  clear: 'Vacuar',
  close: 'Cluder',
  time: 'Hor',
  timeList: 'Hores',
  rangeUnderflow: 'Selecte {min} o plu tard.',
  rangeOverflow: 'Selecte {max} o plu tost.',
  unavailable: 'Ti-ci date ne es disponibil.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Selecter un intervalle de dates',
  startDate: 'Date de comense',
  endDate: 'Date de fine',
  presets: 'Predefinit intervalles',
  apply: 'Applicar',
  cancel: 'Anullar',
  clear: 'Vacuar',
  selectedDays: { one: '{count} die', other: '{count} dies' },
  noRange: 'Null intervalle selectet',
  rangeUnderflow: 'Selecte {min} o plu tard.',
  rangeOverflow: 'Selecte {max} o plu tost.',
  tooShort: { one: 'Selecte adminim {min} die.', other: 'Selecte adminim {min} dies.' },
  tooLong: { one: 'Selecte maxim {max} die.', other: 'Selecte maxim {max} dies.' },
  reversed: 'Li date de fine es ante li date de comense.',
  unavailable: 'Li intervalle contene un date ne disponibil.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Selecter un hor',
  clear: 'Vacuar',
  timeList: 'Hores',
  rangeUnderflow: 'Selecte {min} o plu tard.',
  rangeOverflow: 'Selecte {max} o plu tost.',
  unavailable: 'Ti-ci hor ne es disponibil.',
});
