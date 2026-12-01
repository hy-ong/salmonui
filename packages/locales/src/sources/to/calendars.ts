// Tongan text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Māhina kimuʻa',
  nextMonth: 'Māhina hoko',
  previousYear: 'Taʻu kimuʻa',
  nextYear: 'Taʻu hoko',
  previousDecade: 'Taʻu ʻe hongofulu kimuʻa',
  nextDecade: 'Taʻu ʻe hongofulu hoko',
  today: 'ʻAho ni',
  weekNumber: 'Uk',
  weekNumberHeader: 'Uike',
  weekNumberLabel: 'Uike {week}',
  rangeStartSelected: 'Kuo fili ʻa e {date} ko e ʻaho kamataʻanga',
  selectedRange: '{start} ki he {end}, ʻaho ʻe {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'tttt',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'ʻaʻa',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'HH',
  yearLabel: 'taʻu',
  monthLabel: 'māhina',
  dayLabel: 'ʻaho',
  hourLabel: 'houa',
  minuteLabel: 'miniti',
  secondLabel: 'sekoni',
  dayPeriodLabel: 'HH/EA',
  empty: 'Maha',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Fili ha ʻaho',
  chooseDateTime: 'Fili ha ʻaho mo e taimi',
  clear: 'Fakamaʻa',
  close: 'Tāpuni',
  time: 'Taimi',
  timeList: 'Ngaahi taimi',
  rangeUnderflow: 'Fili ʻa e {min} pe ki mui ai.',
  rangeOverflow: 'Fili ʻa e {max} pe ki muʻa ai.',
  unavailable: 'ʻOku ʻikai ala fili ʻa e ʻaho ko ʻeni.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Fili ha vahaʻa ʻaho',
  startDate: 'ʻAho kamataʻanga',
  endDate: 'ʻAho ngataʻanga',
  presets: 'Ngaahi fili mateuteu',
  apply: 'Ngāueʻaki',
  cancel: 'Fakaʻikaiʻi',
  clear: 'Fakamaʻa',
  selectedDays: 'ʻAho ʻe {count}',
  noRange: 'Kei ʻikai fili ha vahaʻa ʻaho',
  rangeUnderflow: 'Fili ʻa e {min} pe ki mui ai.',
  rangeOverflow: 'Fili ʻa e {max} pe ki muʻa ai.',
  tooShort: 'Fili ha ʻaho ʻe {min} pe lahi ange.',
  tooLong: 'Fili ha ʻaho ʻe {max} pe siʻi ange.',
  reversed: 'ʻOku muʻa ʻa e ʻaho ngataʻanga ʻi he ʻaho kamataʻanga.',
  unavailable: 'ʻOku kau ʻi he vahaʻa ʻaho ha ʻaho ʻoku ʻikai ala fili.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Fili ha taimi',
  clear: 'Fakamaʻa',
  timeList: 'Ngaahi taimi',
  rangeUnderflow: 'Fili ʻa e {min} pe ki mui ai.',
  rangeOverflow: 'Fili ʻa e {max} pe ki muʻa ai.',
  unavailable: 'ʻOku ʻikai ala fili ʻa e taimi ko ʻeni.',
});
