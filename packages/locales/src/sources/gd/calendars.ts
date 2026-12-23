// Scottish Gaelic text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Am mìos roimhe',
  nextMonth: 'An ath-mhìos',
  previousYear: 'A’ bhliadhna roimhe',
  nextYear: 'An ath-bhliadhna',
  previousDecade: 'An deichead roimhe',
  nextDecade: 'An ath-dheichead',
  today: 'An-diugh',
  quarterLabel: 'C{quarter}',
  weekNumber: 'Sn',
  weekNumberHeader: 'Seachdain',
  weekNumberLabel: 'Seachdain {week}',
  rangeStartSelected: 'Ceann-là tòiseachaidh taghte: {date}',
  rangeEndSelected: 'Ceann-là crìochnachaidh taghte: {date}',
  selectedRange: {
    one: '{start} – {end}, {count} latha',
    two: '{start} – {end}, {count} latha',
    few: '{start} – {end}, {count} làithean',
    other: '{start} – {end}, {count} latha',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'bbbb',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'll',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'm',
  yearLabel: 'bliadhna',
  quarterLabel: 'cairteal',
  monthLabel: 'mìos',
  weekLabel: 'seachdain',
  dayLabel: 'latha',
  hourLabel: 'uair',
  minuteLabel: 'mionaid',
  secondLabel: 'diog',
  dayPeriodLabel: 'm/f',
  empty: 'Falamh',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tagh ceann-là',
  chooseDateTime: 'Tagh ceann-là agus àm',
  clear: 'Falamhaich',
  close: 'Dùin',
  time: 'Àm',
  timeList: 'Amannan',
  rangeUnderflow: 'Tagh {min} no nas anmoiche.',
  rangeOverflow: 'Tagh {max} no nas tràithe.',
  unavailable: 'Chan eil an ceann-là seo ri fhaighinn.',
  now: 'An-dràsta',
  apply: 'Cuir an sàs',
  cancel: 'Sguir dheth',
  presets: 'Raointean deiseil',
  removeDate: 'Thoir air falbh {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tagh raon cheann-là',
  startDate: 'Ceann-là tòiseachaidh',
  endDate: 'Ceann-là crìochnachaidh',
  startTime: 'Àm tòiseachaidh',
  endTime: 'Àm crìochnachaidh',
  presets: 'Raointean deiseil',
  apply: 'Cuir an sàs',
  cancel: 'Sguir dheth',
  clear: 'Falamhaich',
  selectedDays: { one: '{count} latha', two: '{count} latha', few: '{count} làithean', other: '{count} latha' },
  noRange: 'Cha deach raon a thaghadh',
  rangeUnderflow: 'Tagh {min} no nas anmoiche.',
  rangeOverflow: 'Tagh {max} no nas tràithe.',
  tooShort: {
    one: 'Tagh {min} latha air a’ char as lugha.',
    two: 'Tagh {min} latha air a’ char as lugha.',
    few: 'Tagh {min} làithean air a’ char as lugha.',
    other: 'Tagh {min} latha air a’ char as lugha.',
  },
  tooLong: {
    one: 'Tagh {max} latha air a’ char as motha.',
    two: 'Tagh {max} latha air a’ char as motha.',
    few: 'Tagh {max} làithean air a’ char as motha.',
    other: 'Tagh {max} latha air a’ char as motha.',
  },
  reversed: 'Tha an ceann-là crìochnachaidh ron cheann-là tòiseachaidh.',
  unavailable: 'Tha ceann-là nach eil ri fhaighinn san raon.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tagh àm',
  clear: 'Falamhaich',
  timeList: 'Amannan',
  rangeUnderflow: 'Tagh {min} no nas anmoiche.',
  rangeOverflow: 'Tagh {max} no nas tràithe.',
  unavailable: 'Chan eil an t-àm seo ri fhaighinn.',
  now: 'An-dràsta',
  apply: 'Cuir an sàs',
  cancel: 'Sguir dheth',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tagh àm',
  startTime: 'Àm tòiseachaidh',
  endTime: 'Àm crìochnachaidh',
  apply: 'Cuir an sàs',
  cancel: 'Sguir dheth',
  clear: 'Falamhaich',
  now: 'An-dràsta',
  presets: 'Raointean deiseil',
  rangeUnderflow: 'Tagh {min} no nas anmoiche.',
  rangeOverflow: 'Tagh {max} no nas tràithe.',
  unavailable: 'Chan eil an t-àm seo ri fhaighinn.',
});
