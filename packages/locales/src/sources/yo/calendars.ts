// Yoruba text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Oṣù tó ṣáájú',
  nextMonth: 'Oṣù tó kàn',
  previousYear: 'Ọdún tó ṣáájú',
  nextYear: 'Ọdún tó kàn',
  previousDecade: 'Ẹ̀wádún tó ṣáájú',
  nextDecade: 'Ẹ̀wádún tó kàn',
  today: 'Òní',
  quarterLabel: 'Ìdá {quarter}',
  weekNumber: 'Ọ̀s',
  weekNumberHeader: 'Ọ̀sẹ̀',
  weekNumberLabel: 'Ọ̀sẹ̀ {week}',
  rangeStartSelected: 'A ti yan {date} gẹ́gẹ́ bí ọjọ́ ìbẹ̀rẹ̀',
  rangeEndSelected: 'A ti yan {date} gẹ́gẹ́ bí ọjọ́ ìparí',
  selectedRange: '{start} sí {end}, ọjọ́ {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  // Whole words: the initials of year and day are the same letter.
  yearPlaceholder: 'ọdún',
  quarterPlaceholder: '–',
  monthPlaceholder: 'oṣù',
  weekPlaceholder: '––',
  dayPlaceholder: 'ọjọ́',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'Àárọ̀',
  yearLabel: 'ọdún',
  quarterLabel: 'ìdá mẹ́rin',
  monthLabel: 'oṣù',
  weekLabel: 'ọ̀sẹ̀',
  dayLabel: 'ọjọ́',
  hourLabel: 'wákàtí',
  minuteLabel: 'ìṣẹ́jú',
  secondLabel: 'ìṣẹ́jú àáyá',
  dayPeriodLabel: 'Àárọ̀/Ọ̀sán',
  empty: 'Ó ṣófo',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Yan ọjọ́',
  chooseDateTime: 'Yan ọjọ́ àti àkókò',
  clear: 'Nù kúrò',
  close: 'Pa dé',
  time: 'Àkókò',
  timeList: 'Àwọn àkókò',
  rangeUnderflow: 'Yan {min} tàbí èyí tó wà lẹ́yìn rẹ̀.',
  rangeOverflow: 'Yan {max} tàbí èyí tó ṣáájú rẹ̀.',
  unavailable: 'Ọjọ́ yìí kò sí fún yíyàn.',
  now: 'Báyìí',
  apply: 'Lò ó',
  cancel: 'Fagi lé e',
  presets: 'Àwọn àṣàyàn tó ti wà nílẹ̀',
  removeDate: 'Yọ {date} kúrò',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Yan ọjọ́ ìbẹ̀rẹ̀ àti ti ìparí',
  startDate: 'Ọjọ́ ìbẹ̀rẹ̀',
  endDate: 'Ọjọ́ ìparí',
  startTime: 'Àkókò ìbẹ̀rẹ̀',
  endTime: 'Àkókò ìparí',
  presets: 'Àwọn àṣàyàn tó ti wà nílẹ̀',
  apply: 'Lò ó',
  cancel: 'Fagi lé e',
  clear: 'Nù kúrò',
  selectedDays: 'Ọjọ́ {count}',
  noRange: 'A kò tíì yan sáà kankan',
  rangeUnderflow: 'Yan {min} tàbí èyí tó wà lẹ́yìn rẹ̀.',
  rangeOverflow: 'Yan {max} tàbí èyí tó ṣáájú rẹ̀.',
  tooShort: 'Yan ọjọ́ {min}, ó kéré tán.',
  tooLong: 'Yan ọjọ́ {max}, ó pọ̀ jù.',
  reversed: 'Ọjọ́ ìparí ṣáájú ọjọ́ ìbẹ̀rẹ̀.',
  unavailable: 'Ọjọ́ tí kò sí fún yíyàn wà nínú sáà yìí.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Yan àkókò',
  clear: 'Nù kúrò',
  timeList: 'Àwọn àkókò',
  rangeUnderflow: 'Yan {min} tàbí èyí tó wà lẹ́yìn rẹ̀.',
  rangeOverflow: 'Yan {max} tàbí èyí tó ṣáájú rẹ̀.',
  unavailable: 'Àkókò yìí kò sí fún yíyàn.',
  now: 'Báyìí',
  apply: 'Lò ó',
  cancel: 'Fagi lé e',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Yan àkókò',
  startTime: 'Àkókò ìbẹ̀rẹ̀',
  endTime: 'Àkókò ìparí',
  apply: 'Lò ó',
  cancel: 'Fagi lé e',
  clear: 'Nù kúrò',
  now: 'Báyìí',
  presets: 'Àwọn àṣàyàn tó ti wà nílẹ̀',
  rangeUnderflow: 'Yan {min} tàbí èyí tó wà lẹ́yìn rẹ̀.',
  rangeOverflow: 'Yan {max} tàbí èyí tó ṣáájú rẹ̀.',
  unavailable: 'Àkókò yìí kò sí fún yíyàn.',
});
