// Classical Syriac text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ܝܪܚܐ ܕܩܕܡ',
  nextMonth: 'ܝܪܚܐ ܕܒܬܪ',
  previousYear: 'ܫܢܬܐ ܕܩܕܡ',
  nextYear: 'ܫܢܬܐ ܕܒܬܪ',
  previousDecade: 'ܥܣܪ ܫ̈ܢܝܢ ܕܩܕܡ',
  nextDecade: 'ܥܣܪ ܫ̈ܢܝܢ ܕܒܬܪ',
  today: 'ܝܘܡܢܐ',
  weekNumber: 'ܫܒ',
  weekNumberHeader: 'ܫܒܘܥܐ',
  weekNumberLabel: 'ܫܒܘܥܐ {week}',
  rangeStartSelected: 'ܐܬܓܒܝ ܝܘܡܐ ܕܫܘܪܝܐ: {date}',
  selectedRange: { one: '{start} – {end}، {count} ܝܘܡܐ', other: '{start} – {end}، {count} ܝܘܡܢ̈ܐ' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ܫܫܫܫ',
  monthPlaceholder: 'ܝܪ',
  dayPlaceholder: 'ܝܘ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ܩܛ',
  yearLabel: 'ܫܢܬܐ',
  monthLabel: 'ܝܪܚܐ',
  dayLabel: 'ܝܘܡܐ',
  hourLabel: 'ܫܥܬܐ',
  minuteLabel: 'ܩܛܝܢܐ',
  secondLabel: 'ܪܦܦܐ',
  dayPeriodLabel: 'ܩܛ/ܒܛ',
  empty: 'ܣܦܝܩ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ܓܒܝ ܝܘܡܐ',
  chooseDateTime: 'ܓܒܝ ܝܘܡܐ ܘܫܥܬܐ',
  clear: 'ܕܟܝ',
  close: 'ܐܚܘܕ',
  time: 'ܫܥܬܐ',
  timeList: 'ܫ̈ܥܐ',
  rangeUnderflow: 'ܓܒܝ {min} ܐܘ ܒܬܪܗ.',
  rangeOverflow: 'ܓܒܝ {max} ܐܘ ܩܕܡܘܗܝ.',
  unavailable: 'ܝܘܡܐ ܗܢܐ ܠܐ ܡܬܓܒܐ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ܓܒܝ ܬܚܘܡܐ ܕܝܘܡܢ̈ܐ',
  startDate: 'ܝܘܡܐ ܕܫܘܪܝܐ',
  endDate: 'ܝܘܡܐ ܕܫܘܠܡܐ',
  presets: 'ܬܚܘ̈ܡܐ ܡܛܝ̈ܒܐ',
  apply: 'ܣܝܡ',
  cancel: 'ܒܛܠ',
  clear: 'ܕܟܝ',
  selectedDays: { one: '{count} ܝܘܡܐ', other: '{count} ܝܘܡܢ̈ܐ' },
  noRange: 'ܠܐ ܐܬܓܒܝ ܬܚܘܡܐ',
  rangeUnderflow: 'ܓܒܝ {min} ܐܘ ܒܬܪܗ.',
  rangeOverflow: 'ܓܒܝ {max} ܐܘ ܩܕܡܘܗܝ.',
  tooShort: { one: 'ܓܒܝ ܠܐ ܒܨܝܪ ܡܢ {min} ܝܘܡܐ.', other: 'ܓܒܝ ܠܐ ܒܨܝܪ ܡܢ {min} ܝܘܡܢ̈ܐ.' },
  tooLong: { one: 'ܓܒܝ ܠܐ ܝܬܝܪ ܡܢ {max} ܝܘܡܐ.', other: 'ܓܒܝ ܠܐ ܝܬܝܪ ܡܢ {max} ܝܘܡܢ̈ܐ.' },
  reversed: 'ܝܘܡܐ ܕܫܘܠܡܐ ܩܕܡ ܝܘܡܐ ܕܫܘܪܝܐ ܗܘ.',
  unavailable: 'ܒܬܚܘܡܐ ܐܝܬ ܝܘܡܐ ܕܠܐ ܡܬܓܒܐ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ܓܒܝ ܫܥܬܐ',
  clear: 'ܕܟܝ',
  timeList: 'ܫ̈ܥܐ',
  rangeUnderflow: 'ܓܒܝ {min} ܐܘ ܒܬܪܗ.',
  rangeOverflow: 'ܓܒܝ {max} ܐܘ ܩܕܡܘܗܝ.',
  unavailable: 'ܫܥܬܐ ܗܕܐ ܠܐ ܡܬܓܒܝܐ.',
});
