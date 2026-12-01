// Low German text of the @salmonui/calendars families. CLDR has no plural
// rules for Low German, so every count reads the same ("Daag: {count}").
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Vörig Maand',
  nextMonth: 'Neegst Maand',
  previousYear: 'Vörig Johr',
  nextYear: 'Neegst Johr',
  previousDecade: 'Vörig Johrteihnt',
  nextDecade: 'Neegst Johrteihnt',
  today: 'Vundaag',
  weekNumber: 'Wk',
  weekNumberHeader: 'Week',
  weekNumberLabel: 'Week {week}',
  rangeStartSelected: 'Anfangsdatum: {date}',
  selectedRange: '{start} bet {end}, Daag: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'JJJJ',
  monthPlaceholder: 'MM',
  dayPlaceholder: 'DD',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'vm.',
  yearLabel: 'Johr',
  monthLabel: 'Maand',
  dayLabel: 'Dag',
  hourLabel: 'Stünn',
  minuteLabel: 'Minuut',
  secondLabel: 'Sekunn',
  dayPeriodLabel: 'vm./nm.',
  empty: 'Leddig',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum utwählen',
  chooseDateTime: 'Datum un Tiet utwählen',
  clear: 'Leddig maken',
  close: 'Tomaken',
  time: 'Tiet',
  timeList: 'Tieden',
  rangeUnderflow: 'Wähl {min} oder later.',
  rangeOverflow: 'Wähl {max} oder fröher.',
  unavailable: 'Dit Datum is nich verfögbor.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tietruum utwählen',
  startDate: 'Anfangsdatum',
  endDate: 'Enndatum',
  presets: 'Vörinstellen',
  apply: 'Anwennen',
  cancel: 'Afbreken',
  clear: 'Leddig maken',
  selectedDays: 'Daag: {count}',
  noRange: 'Keen Tietruum utwählt',
  rangeUnderflow: 'Wähl {min} oder later.',
  rangeOverflow: 'Wähl {max} oder fröher.',
  tooShort: 'Wähl tominnst {min} Daag.',
  tooLong: 'Wähl hööchstens {max} Daag.',
  reversed: 'Dat Enndatum liggt vör dat Anfangsdatum.',
  unavailable: 'In den Tietruum is en Datum, dat nich verfögbor is.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Tiet utwählen',
  clear: 'Leddig maken',
  timeList: 'Tieden',
  rangeUnderflow: 'Wähl {min} oder later.',
  rangeOverflow: 'Wähl {max} oder fröher.',
  unavailable: 'Disse Tiet is nich verfögbor.',
});
