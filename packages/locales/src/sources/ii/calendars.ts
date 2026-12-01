// Nuosu (Liangshan Yi) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ꂴꆽꆪ',
  nextMonth: 'ꊂꆈꆪ',
  previousYear: 'ꂴꆽꈎ',
  nextYear: 'ꊂꆈꈎ',
  previousDecade: 'ꂴꆽꊰꈎ',
  nextDecade: 'ꊂꆈꊰꈎ',
  today: 'ꀃꑍ',
  weekNumber: 'ꑟꏾ',
  weekNumberHeader: 'ꑟꏾ',
  weekNumberLabel: 'ꑟꏾ {week}',
  rangeStartSelected: '{date} ꈁꏂꏜꏾꌋ',
  selectedRange: '{start}–{end}，{count} ꑍ',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ꈎ',
  monthPlaceholder: 'ꆪ',
  dayPlaceholder: 'ꑍ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ꎭꀕ',
  yearLabel: 'ꈎ',
  monthLabel: 'ꆪ',
  dayLabel: 'ꑍ',
  hourLabel: 'ꑩꏂ',
  minuteLabel: 'ꃚ',
  secondLabel: 'ꂳ',
  dayPeriodLabel: 'ꎭꀕ/ꑣꀕ',
  empty: 'ꀋꐥ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ꏜꏾꌋ',
  chooseDateTime: 'ꏜꏾ、ꄮꌋ',
  clear: 'ꁦꎴ',
  close: 'ꇴꀘ',
  time: 'ꄮ',
  timeList: 'ꄮ',
  rangeUnderflow: 'ꌋ：{min} ꉷꊂꆈ。',
  rangeOverflow: 'ꌋ：{max} ꉷꂴꆽ。',
  unavailable: 'ꏜꏾꋋꀋꌬ。',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ꏜꏾꃓꃤꌋ',
  startDate: 'ꈁꏂꏜꏾ',
  endDate: 'ꏦꎼꏜꏾ',
  presets: 'ꒃꎸ',
  apply: 'ꌬ',
  cancel: 'ꐎꑩ',
  clear: 'ꁦꎴ',
  selectedDays: '{count} ꑍ',
  noRange: 'ꃓꃤꀋꌋ',
  rangeUnderflow: 'ꌋ：{min} ꉷꊂꆈ。',
  rangeOverflow: 'ꌋ：{max} ꉷꂴꆽ。',
  tooShort: 'ꍝꎴ {min} ꑍꌋ。',
  tooLong: 'ꍝꄌ {max} ꑍꌋ。',
  reversed: 'ꏦꎼꏜꏾꈁꏂꏜꏾꂴꆽꐥ。',
  unavailable: 'ꃓꃤꈐꏭꀋꌬꏜꏾꐥ。',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ꄮꌋ',
  clear: 'ꁦꎴ',
  timeList: 'ꄮ',
  rangeUnderflow: 'ꌋ：{min} ꉷꊂꆈ。',
  rangeOverflow: 'ꌋ：{max} ꉷꂴꆽ。',
  unavailable: 'ꄮꋋꀋꌬ。',
});
