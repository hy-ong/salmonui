// Lithuanian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ankstesnis mėnuo',
  nextMonth: 'Kitas mėnuo',
  previousYear: 'Ankstesni metai',
  nextYear: 'Kiti metai',
  previousDecade: 'Ankstesnis dešimtmetis',
  nextDecade: 'Kitas dešimtmetis',
  today: 'Šiandien',
  quarterLabel: '{quarter} ketv.',
  weekNumber: 'Sav.',
  weekNumberHeader: 'Savaitė',
  weekNumberLabel: '{week} savaitė',
  rangeStartSelected: 'Pasirinkta pradžios data: {date}',
  rangeEndSelected: 'Pasirinkta pabaigos data: {date}',
  selectedRange: { one: 'Nuo {start} iki {end}, {count} diena', few: 'Nuo {start} iki {end}, {count} dienos', other: 'Nuo {start} iki {end}, {count} dienų' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'mmmm',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // The day periods of `Intl`: priešpiet and popiet.
  dayPeriodPlaceholder: 'priešpiet',
  yearLabel: 'metai',
  quarterLabel: 'ketvirtis',
  monthLabel: 'mėnuo',
  weekLabel: 'savaitė',
  dayLabel: 'diena',
  hourLabel: 'valanda',
  minuteLabel: 'minutė',
  secondLabel: 'sekundė',
  dayPeriodLabel: 'priešpiet / popiet',
  empty: 'Tuščia',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pasirinkti datą',
  chooseDateTime: 'Pasirinkti datą ir laiką',
  clear: 'Išvalyti',
  close: 'Uždaryti',
  time: 'Laikas',
  timeList: 'Laikų sąrašas',
  rangeUnderflow: 'Anksčiausia galima reikšmė: {min}.',
  rangeOverflow: 'Vėliausia galima reikšmė: {max}.',
  unavailable: 'Šios datos pasirinkti negalima.',
  now: 'Dabar',
  apply: 'Taikyti',
  cancel: 'Atšaukti',
  presets: 'Parengti intervalai',
  removeDate: 'Pašalinti: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pasirinkti datų intervalą',
  startDate: 'Pradžios data',
  endDate: 'Pabaigos data',
  startTime: 'Pradžios laikas',
  endTime: 'Pabaigos laikas',
  presets: 'Parengti intervalai',
  apply: 'Taikyti',
  cancel: 'Atšaukti',
  clear: 'Išvalyti',
  selectedDays: { one: '{count} diena', few: '{count} dienos', other: '{count} dienų' },
  noRange: 'Intervalas nepasirinktas',
  rangeUnderflow: 'Anksčiausia galima reikšmė: {min}.',
  rangeOverflow: 'Vėliausia galima reikšmė: {max}.',
  tooShort: { one: 'Pasirinkite bent {min} dieną.', few: 'Pasirinkite bent {min} dienas.', other: 'Pasirinkite bent {min} dienų.' },
  tooLong: {
    one: 'Pasirinkite ne daugiau kaip {max} dieną.',
    few: 'Pasirinkite ne daugiau kaip {max} dienas.',
    other: 'Pasirinkite ne daugiau kaip {max} dienų.',
  },
  reversed: 'Pabaigos data ankstesnė už pradžios datą.',
  unavailable: 'Intervale yra data, kurios pasirinkti negalima.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pasirinkti laiką',
  clear: 'Išvalyti',
  timeList: 'Laikų sąrašas',
  rangeUnderflow: 'Anksčiausia galima reikšmė: {min}.',
  rangeOverflow: 'Vėliausia galima reikšmė: {max}.',
  unavailable: 'Šio laiko pasirinkti negalima.',
  now: 'Dabar',
  apply: 'Taikyti',
  cancel: 'Atšaukti',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pasirinkti laiką',
  startTime: 'Pradžios laikas',
  endTime: 'Pabaigos laikas',
  apply: 'Taikyti',
  cancel: 'Atšaukti',
  clear: 'Išvalyti',
  now: 'Dabar',
  presets: 'Parengti intervalai',
  rangeUnderflow: 'Anksčiausia galima reikšmė: {min}.',
  rangeOverflow: 'Vėliausia galima reikšmė: {max}.',
  unavailable: 'Šio laiko pasirinkti negalima.',
});
