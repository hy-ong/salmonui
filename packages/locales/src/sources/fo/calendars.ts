// Faroese text of the @salmonui/calendars families. Dates come in the
// nominative, so the messages name them after a colon or as the subject.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Fyrri mánaður',
  nextMonth: 'Næsti mánaður',
  previousYear: 'Fyrra ár',
  nextYear: 'Næsta ár',
  previousDecade: 'Fyrra áratíggju',
  nextDecade: 'Næsta áratíggju',
  today: 'Í dag',
  weekNumber: 'Vk.',
  weekNumberHeader: 'Vika',
  weekNumberLabel: 'Vika {week}',
  rangeStartSelected: 'Byrjanardagur valdur: {date}',
  selectedRange: { one: '{start} – {end}, {count} dagur', other: '{start} – {end}, {count} dagar' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'áááá',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ár',
  monthLabel: 'mánaður',
  dayLabel: 'dagur',
  hourLabel: 'tími',
  minuteLabel: 'minuttur',
  secondLabel: 'sekund',
  dayPeriodLabel: 'AM/PM',
  empty: 'Tómt',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Vel dagfesting',
  chooseDateTime: 'Vel dagfesting og tíð',
  clear: 'Rudda',
  close: 'Lat aftur',
  time: 'Tíð',
  timeList: 'Tíðir',
  rangeUnderflow: 'Fyrsta loyvda dagfesting er {min}.',
  rangeOverflow: 'Seinasta loyvda dagfesting er {max}.',
  unavailable: 'Henda dagfesting er ikki tøk.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vel tíðarskeið',
  startDate: 'Byrjanardagur',
  endDate: 'Endadagur',
  presets: 'Fyrisett tíðarskeið',
  apply: 'Nýt',
  cancel: 'Angra',
  clear: 'Rudda',
  selectedDays: { one: '{count} dagur', other: '{count} dagar' },
  noRange: 'Einki tíðarskeið valt',
  rangeUnderflow: 'Fyrsta loyvda dagfesting er {min}.',
  rangeOverflow: 'Seinasta loyvda dagfesting er {max}.',
  tooShort: { one: 'Vel í minsta lagi {min} dag.', other: 'Vel í minsta lagi {min} dagar.' },
  tooLong: { one: 'Vel í mesta lagi {max} dag.', other: 'Vel í mesta lagi {max} dagar.' },
  reversed: 'Endadagurin er undan byrjanardegnum.',
  unavailable: 'Tíðarskeiðið inniheldur eina dagfesting, sum ikki er tøk.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vel tíð',
  clear: 'Rudda',
  timeList: 'Tíðir',
  rangeUnderflow: 'Fyrsta loyvda tíð er {min}.',
  rangeOverflow: 'Seinasta loyvda tíð er {max}.',
  unavailable: 'Henda tíð er ikki tøk.',
});
