// Xhosa text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Inyanga edlulileyo',
  nextMonth: 'Inyanga elandelayo',
  previousYear: 'Unyaka odlulileyo',
  nextYear: 'Unyaka olandelayo',
  previousDecade: 'Ishumi leminyaka elidlulileyo',
  nextDecade: 'Ishumi leminyaka elilandelayo',
  today: 'Namhlanje',
  weekNumber: 'Iv',
  weekNumberHeader: 'Iveki',
  weekNumberLabel: 'Iveki {week}',
  rangeStartSelected: 'Umhla wokuqala: {date}',
  selectedRange: { one: '{start} ukuya ku-{end}, usuku olunye', other: '{start} ukuya ku-{end}, iintsuku ezi-{count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'nnnn',
  monthPlaceholder: 'ii',
  dayPlaceholder: 'uu',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR uses AM and PM for Xhosa.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'unyaka',
  monthLabel: 'inyanga',
  dayLabel: 'usuku',
  hourLabel: 'iyure',
  minuteLabel: 'umzuzu',
  secondLabel: 'umzuzwana',
  dayPeriodLabel: 'AM/PM',
  empty: 'Akukho nto',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Khetha umhla',
  chooseDateTime: 'Khetha umhla nexesha',
  clear: 'Coca',
  close: 'Vala',
  time: 'Ixesha',
  timeList: 'Amaxesha',
  rangeUnderflow: 'Khetha umhla ukusukela ku-{min}.',
  rangeOverflow: 'Khetha umhla ongadluli ku-{max}.',
  unavailable: 'Lo mhla awufumaneki.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Khetha uluhlu lwemihla',
  startDate: 'Umhla wokuqala',
  endDate: 'Umhla wokugqibela',
  presets: 'Ezimiselweyo',
  apply: 'Sebenzisa',
  cancel: 'Rhoxisa',
  clear: 'Coca',
  selectedDays: { one: 'Usuku olunye', other: 'Iintsuku ezi-{count}' },
  noRange: 'Akukho luhlu lukhethiweyo',
  rangeUnderflow: 'Khetha umhla ukusukela ku-{min}.',
  rangeOverflow: 'Khetha umhla ongadluli ku-{max}.',
  tooShort: { one: 'Khetha ubuncinane usuku olunye.', other: 'Khetha ubuncinane iintsuku ezi-{min}.' },
  tooLong: { one: 'Khetha ubuninzi usuku olunye.', other: 'Khetha ubuninzi iintsuku ezi-{max}.' },
  reversed: 'Umhla wokugqibela ungaphambi komhla wokuqala.',
  unavailable: 'Uluhlu luquka umhla ongafumanekiyo.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Khetha ixesha',
  clear: 'Coca',
  timeList: 'Amaxesha',
  rangeUnderflow: 'Khetha ixesha ukusukela ku-{min}.',
  rangeOverflow: 'Khetha ixesha elingadluli ku-{max}.',
  unavailable: 'Eli xesha alifumaneki.',
});
