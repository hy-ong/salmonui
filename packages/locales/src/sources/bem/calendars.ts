// Bemba (Ichibemba) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Umweshi wapitile',
  nextMonth: 'Umweshi ukonkapo',
  previousYear: 'Umwaka wapitile',
  nextYear: 'Umwaka ukonkapo',
  previousDecade: 'Imyaka ikumi iyapitile',
  nextDecade: 'Imyaka ikumi ikonkapo',
  today: 'Lelo',
  weekNumber: 'Mul.',
  weekNumberHeader: 'Umulungu',
  weekNumberLabel: 'Umulungu {week}',
  rangeStartSelected: 'Ubushiku bwa kutampa: {date}',
  selectedRange: { one: '{start} – {end}, ubushiku {count}', other: '{start} – {end}, inshiku {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'mmmm',
  monthPlaceholder: 'mw',
  dayPlaceholder: 'bb',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'uluchelo',
  yearLabel: 'umwaka',
  monthLabel: 'umweshi',
  dayLabel: 'ubushiku',
  hourLabel: 'insa',
  minuteLabel: 'mineti',
  secondLabel: 'sekondi',
  dayPeriodLabel: 'uluchelo/akasuba',
  empty: 'Tapali icili mo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Sala ubushiku',
  chooseDateTime: 'Sala ubushiku ne nsa',
  clear: 'Fufuta',
  close: 'Isala',
  time: 'Insa',
  timeList: 'Inshita',
  rangeUnderflow: 'Saleni {min} nangu pa numa yaco.',
  rangeOverflow: 'Saleni {max} nangu ilyo talilafika.',
  unavailable: 'Ubu bushiku tabusalwa.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Sala inshiku ukufuma no kufika',
  startDate: 'Ubushiku bwa kutampa',
  endDate: 'Ubushiku bwa kupwa',
  presets: 'Inshiku shaipekanishiwa',
  apply: 'Bomfya',
  cancel: 'Leka',
  clear: 'Fufuta',
  selectedDays: { one: 'Ubushiku {count}', other: 'Inshiku {count}' },
  noRange: 'Tapali inshiku shasalwa',
  rangeUnderflow: 'Saleni {min} nangu pa numa yaco.',
  rangeOverflow: 'Saleni {max} nangu ilyo talilafika.',
  tooShort: { one: 'Saleni nangu ubushiku {min}.', other: 'Saleni nangu inshiku {min}.' },
  tooLong: { one: 'Mwilacilamo ubushiku {max}.', other: 'Mwilacilamo inshiku {max}.' },
  reversed: 'Ubushiku bwa kupwa buli pa ntanshi ya bushiku bwa kutampa.',
  unavailable: 'Muli izi nshiku muli ubushiku ubushisalwa.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Sala insa',
  clear: 'Fufuta',
  timeList: 'Inshita',
  rangeUnderflow: 'Saleni {min} nangu pa numa yaco.',
  rangeOverflow: 'Saleni {max} nangu ilyo talilafika.',
  unavailable: 'Iyi nsa taisalwa.',
});
