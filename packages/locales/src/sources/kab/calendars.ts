// Kabyle text of the @salmonui/calendars families. Kabyle uses "one" for 0
// and 1, so that form keeps {count}; nouns after a number take the construct
// state with "n" (2 n wussan).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Aggur yezrin',
  nextMonth: 'Aggur d-iteddun',
  previousYear: 'Aseggas yezrin',
  nextYear: 'Aseggas d-iteddun',
  previousDecade: 'Tamrawt yezrin',
  nextDecade: 'Tamrawt d-iteddun',
  today: 'Ass-a',
  weekNumber: 'Dr',
  weekNumberHeader: 'Ddurt',
  weekNumberLabel: 'Ddurt {week}',
  rangeStartSelected: 'Azemz n tazwara: {date}',
  selectedRange: { one: 'Seg {start} ar {end}, {count} n wass', other: 'Seg {start} ar {end}, {count} n wussan' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  monthPlaceholder: 'gg',
  dayPlaceholder: 'ss',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'n tufat',
  yearLabel: 'aseggas',
  monthLabel: 'aggur',
  dayLabel: 'ass',
  hourLabel: 'tamert',
  minuteLabel: 'tamrect',
  secondLabel: 'tasint',
  dayPeriodLabel: 'n tufat / n tmeddit',
  empty: 'D ilem',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Fren azemz',
  chooseDateTime: 'Fren azemz d wakud',
  clear: 'Sfeḍ',
  close: 'Mdel',
  time: 'Akud',
  timeList: 'Akuden',
  rangeUnderflow: 'Fren {min} neɣ deffir-s.',
  rangeOverflow: 'Fren {max} neɣ uqbel-is.',
  unavailable: 'Azemz-a ulac-it.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Fren azilal n yizemzen',
  startDate: 'Azemz n tazwara',
  endDate: 'Azemz n taggara',
  presets: 'Tiwila yettwasbadun',
  apply: 'Snes',
  cancel: 'Sefsex',
  clear: 'Sfeḍ',
  selectedDays: { one: '{count} n wass', other: '{count} n wussan' },
  noRange: 'Ulac azilal yettwafernen',
  rangeUnderflow: 'Fren {min} neɣ deffir-s.',
  rangeOverflow: 'Fren {max} neɣ uqbel-is.',
  tooShort: { one: 'Fren ma drus {min} n wass.', other: 'Fren ma drus {min} n wussan.' },
  tooLong: { one: 'Fren ma ugar {max} n wass.', other: 'Fren ma ugar {max} n wussan.' },
  reversed: 'Azemz n taggara yezwar azemz n tazwara.',
  unavailable: 'Azilal yegber azemz ur nelli ara.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Fren akud',
  clear: 'Sfeḍ',
  timeList: 'Akuden',
  rangeUnderflow: 'Fren {min} neɣ deffir-s.',
  rangeOverflow: 'Fren {max} neɣ uqbel-is.',
  unavailable: 'Akud-a ulac-it.',
});
