// Nheengatu text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Yasí kuera',
  nextMonth: 'Amũ yasí',
  previousYear: 'Akayú kuera',
  nextYear: 'Amũ akayú',
  previousDecade: 'Yepé-putimaã akayú kuera',
  nextDecade: 'Amũ yepé-putimaã akayú',
  today: 'Wií',
  weekNumber: 'Sẽm.',
  weekNumberHeader: 'Sẽmãna',
  weekNumberLabel: 'Sẽmãna {week}',
  rangeStartSelected: 'Ara yupirũsawa: {date}',
  selectedRange: { other: '{start} – {end}, ara itá: {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'yy',
  dayPlaceholder: 'aa',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // CLDR day period of yrl.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'akayú',
  monthLabel: 'yasí',
  dayLabel: 'ara',
  hourLabel: 'hura',
  minuteLabel: 'minutu',
  secondLabel: 'segũdu',
  dayPeriodLabel: 'AM/PM',
  empty: 'Ti aikué maã',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Repurawaka ara',
  chooseDateTime: 'Repurawaka ara asuí hura',
  clear: 'Reyuká upaĩ',
  close: 'Resukenda',
  time: 'Hura',
  timeList: 'Hura itá',
  rangeUnderflow: 'Repurawaka {min}, u amũ ara riré.',
  rangeOverflow: 'Repurawaka {max}, u amũ ara renondé.',
  unavailable: 'Kuá ara ti aikué repurawaka arama.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Repurawaka ara itá',
  startDate: 'Ara yupirũsawa',
  endDate: 'Ara paúsawa',
  presets: 'Purawakasawa itá',
  apply: 'Repurú',
  cancel: 'Rexari',
  clear: 'Reyuká upaĩ',
  selectedDays: { other: 'Ara itá: {count}' },
  noRange: 'Ti aikué ara repurawaka',
  rangeUnderflow: 'Repurawaka {min}, u amũ ara riré.',
  rangeOverflow: 'Repurawaka {max}, u amũ ara renondé.',
  tooShort: { other: 'Ara itá mirĩ rete: {min}.' },
  tooLong: { other: 'Ara itá turusú rete: {max}.' },
  reversed: 'Ara paúsawa usika ara yupirũsawa renondé.',
  unavailable: 'Ara itá upé aikué yepé ara ti repurawaka arama.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Repurawaka hura',
  clear: 'Reyuká upaĩ',
  timeList: 'Hura itá',
  rangeUnderflow: 'Repurawaka {min}, u amũ hura riré.',
  rangeOverflow: 'Repurawaka {max}, u amũ hura renondé.',
  unavailable: 'Kuá hura ti aikué repurawaka arama.',
});
