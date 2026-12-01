// Kabuverdianu (ALUPEC) text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mes anterior',
  nextMonth: 'Prósimu mes',
  previousYear: 'Anu anterior',
  nextYear: 'Prósimu anu',
  previousDecade: 'Dékada anterior',
  nextDecade: 'Prósimu dékada',
  today: 'Oji',
  weekNumber: 'Sim.',
  weekNumberHeader: 'Simana',
  weekNumberLabel: 'Simana {week}',
  rangeStartSelected: '{date} skodjedu komu data di kumesu',
  selectedRange: '{start} ti {end}, {count} dia',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'am',
  yearLabel: 'anu',
  monthLabel: 'mes',
  dayLabel: 'dia',
  hourLabel: 'ora',
  minuteLabel: 'minutu',
  secondLabel: 'sigundu',
  dayPeriodLabel: 'am/pm',
  empty: 'Bazíu',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Skodji data',
  chooseDateTime: 'Skodji data i ora',
  clear: 'Linpa',
  close: 'Fitxa',
  time: 'Ora',
  timeList: 'Oras',
  rangeUnderflow: 'Skodji {min} o más tardi.',
  rangeOverflow: 'Skodji {max} o más sedu.',
  unavailable: 'Es data li ka sta disponível.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Skodji intervalu di data',
  startDate: 'Data di kumesu',
  endDate: 'Data di fin',
  presets: 'Intervalu prontu',
  apply: 'Aplika',
  cancel: 'Kansela',
  clear: 'Linpa',
  selectedDays: '{count} dia',
  noRange: 'Ka ten intervalu skodjedu',
  rangeUnderflow: 'Skodji {min} o más tardi.',
  rangeOverflow: 'Skodji {max} o más sedu.',
  tooShort: 'Skodji pelu menus {min} dia.',
  tooLong: 'Skodji ti {max} dia, máximu.',
  reversed: 'Data di fin sta antis di data di kumesu.',
  unavailable: 'Intervalu ten un data ki ka sta disponível.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Skodji ora',
  clear: 'Linpa',
  timeList: 'Oras',
  rangeUnderflow: 'Skodji {min} o más tardi.',
  rangeOverflow: 'Skodji {max} o más sedu.',
  unavailable: 'Es ora li ka sta disponível.',
});
