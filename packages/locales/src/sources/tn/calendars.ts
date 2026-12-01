// Tswana text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Kgwedi e e fetileng',
  nextMonth: 'Kgwedi e e latelang',
  previousYear: 'Ngwaga o o fetileng',
  nextYear: 'Ngwaga o o latelang',
  previousDecade: 'Dingwaga di le lesome tse di fetileng',
  nextDecade: 'Dingwaga di le lesome tse di latelang',
  today: 'Gompieno',
  weekNumber: 'Bk',
  weekNumberHeader: 'Beke',
  weekNumberLabel: 'Beke {week}',
  rangeStartSelected: 'Letlha la tshimologo le tlhophilwe: {date}',
  selectedRange: { one: '{start} go ya go {end}, letsatsi le le {count}', other: '{start} go ya go {end}, malatsi a le {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'nnnn',
  monthPlaceholder: 'kk',
  dayPlaceholder: 'll',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ngwaga',
  monthLabel: 'kgwedi',
  dayLabel: 'letsatsi',
  hourLabel: 'ura',
  minuteLabel: 'motsotso',
  secondLabel: 'motsotswana',
  dayPeriodLabel: 'AM/PM',
  empty: 'Ga go na sepe',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tlhopha letlha',
  chooseDateTime: 'Tlhopha letlha le nako',
  clear: 'Phepafatsa',
  close: 'Tswala',
  time: 'Nako',
  timeList: 'Dinako',
  rangeUnderflow: 'Tlhopha {min} kgotsa morago ga foo.',
  rangeOverflow: 'Tlhopha {max} kgotsa pele ga foo.',
  unavailable: 'Letlha le ga le yo.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tlhopha paka ya matlha',
  startDate: 'Letlha la tshimologo',
  endDate: 'Letlha la bofelo',
  presets: 'Ditlhopho tse di baakantsweng',
  apply: 'Dirisa',
  cancel: 'Khansela',
  clear: 'Phepafatsa',
  selectedDays: { one: 'letsatsi le le {count}', other: 'malatsi a le {count}' },
  noRange: 'Ga go a tlhophiwa paka',
  rangeUnderflow: 'Tlhopha {min} kgotsa morago ga foo.',
  rangeOverflow: 'Tlhopha {max} kgotsa pele ga foo.',
  tooShort: { one: 'Tlhopha bonnye letsatsi le le {min}.', other: 'Tlhopha bonnye malatsi a le {min}.' },
  tooLong: { one: 'Tlhopha letsatsi le le sa feteng {max}.', other: 'Tlhopha malatsi a a sa feteng {max}.' },
  reversed: 'Letlha la bofelo le pele ga letlha la tshimologo.',
  unavailable: 'Paka e e na le letlha le le seyong.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tlhopha nako',
  clear: 'Phepafatsa',
  timeList: 'Dinako',
  rangeUnderflow: 'Tlhopha {min} kgotsa morago ga foo.',
  rangeOverflow: 'Tlhopha {max} kgotsa pele ga foo.',
  unavailable: 'Nako e ga e yo.',
});
