// Southern Sotho (South African orthography) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Kgwedi e fetileng',
  nextMonth: 'Kgwedi e latelang',
  previousYear: 'Selemo se fetileng',
  nextYear: 'Selemo se latelang',
  previousDecade: 'Dilemo tse leshome tse fetileng',
  nextDecade: 'Dilemo tse leshome tse latelang',
  today: 'Kajeno',
  weekNumber: 'Bk',
  weekNumberHeader: 'Beke',
  weekNumberLabel: 'Beke {week}',
  rangeStartSelected: 'Letsatsi la ho qala le kgethilwe: {date}',
  selectedRange: { one: '{start} ho isa {end}, letsatsi le {count}', other: '{start} ho isa {end}, matsatsi a {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  monthPlaceholder: 'kk',
  dayPlaceholder: 'll',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'selemo',
  monthLabel: 'kgwedi',
  dayLabel: 'letsatsi',
  hourLabel: 'hora',
  minuteLabel: 'motsotso',
  secondLabel: 'motsotswana',
  dayPeriodLabel: 'AM/PM',
  empty: 'Ha ho letho',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Kgetha letsatsi',
  chooseDateTime: 'Kgetha letsatsi le nako',
  clear: 'Hlwekisa',
  close: 'Kwala',
  time: 'Nako',
  timeList: 'Dinako',
  rangeUnderflow: 'Kgetha {min} kapa ka mora moo.',
  rangeOverflow: 'Kgetha {max} kapa pele ho moo.',
  unavailable: 'Letsatsi lena ha le fumanehe.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Kgetha sebaka sa matsatsi',
  startDate: 'Letsatsi la ho qala',
  endDate: 'Letsatsi la ho qetela',
  presets: 'Dikgetho tse lokisitsweng',
  apply: 'Sebedisa',
  cancel: 'Khansela',
  clear: 'Hlwekisa',
  selectedDays: { one: 'letsatsi le {count}', other: 'matsatsi a {count}' },
  noRange: 'Ha ho sebaka se kgethilweng',
  rangeUnderflow: 'Kgetha {min} kapa ka mora moo.',
  rangeOverflow: 'Kgetha {max} kapa pele ho moo.',
  tooShort: { one: 'Kgetha bonyane letsatsi le {min}.', other: 'Kgetha bonyane matsatsi a {min}.' },
  tooLong: { one: 'Kgetha letsatsi le sa feteng {max}.', other: 'Kgetha matsatsi a sa feteng {max}.' },
  reversed: 'Letsatsi la ho qetela le pele ho letsatsi la ho qala.',
  unavailable: 'Sebaka sena se na le letsatsi le sa fumaneheng.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Kgetha nako',
  clear: 'Hlwekisa',
  timeList: 'Dinako',
  rangeUnderflow: 'Kgetha {min} kapa ka mora moo.',
  rangeOverflow: 'Kgetha {max} kapa pele ho moo.',
  unavailable: 'Nako ena ha e fumanehe.',
});
