// Oromo (Qubee) text of the @salmonui/calendars families. A noun stays the
// same after a number ("guyyaa 5"), so the counts need no plural forms.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Ji’a darbe',
  nextMonth: 'Ji’a itti aanu',
  previousYear: 'Waggaa darbe',
  nextYear: 'Waggaa itti aanu',
  previousDecade: 'Waggoota kudhan darban',
  nextDecade: 'Waggoota kudhan itti aanan',
  today: 'Har’a',
  weekNumber: 'Tor.',
  weekNumberHeader: 'Torbee',
  weekNumberLabel: 'Torbee {week}',
  rangeStartSelected: 'Guyyaa jalqabaa: {date}',
  selectedRange: '{start} – {end}, guyyaa {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'wwww',
  monthPlaceholder: 'jj',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'WD',
  yearLabel: 'waggaa',
  monthLabel: 'ji’a',
  dayLabel: 'guyyaa',
  hourLabel: 'sa’aatii',
  minuteLabel: 'daqiiqaa',
  secondLabel: 'sekoondii',
  dayPeriodLabel: 'WD/WB',
  empty: 'Duwwaa',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Guyyaa filadhu',
  chooseDateTime: 'Guyyaa fi yeroo filadhu',
  clear: 'Haqi',
  close: 'Cufi',
  time: 'Yeroo',
  timeList: 'Yeroowwan',
  rangeUnderflow: 'Guyyaa {min} ykn isaa booda filadhu.',
  rangeOverflow: 'Guyyaa {max} ykn isaa dura filadhu.',
  unavailable: 'Guyyaan kun hin argamu.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Daangaa guyyaa filadhu',
  startDate: 'Guyyaa jalqabaa',
  endDate: 'Guyyaa xumuraa',
  presets: 'Kan duraan qophaa’an',
  apply: 'Hojiirra oolchi',
  cancel: 'Dhiisi',
  clear: 'Haqi',
  selectedDays: 'Guyyaa {count}',
  noRange: 'Daangaan hin filatamne',
  rangeUnderflow: 'Guyyaa {min} ykn isaa booda filadhu.',
  rangeOverflow: 'Guyyaa {max} ykn isaa dura filadhu.',
  tooShort: 'Yoo xiqqaate guyyaa {min} filadhu.',
  tooLong: 'Yoo baay’ate guyyaa {max} filadhu.',
  reversed: 'Guyyaan xumuraa guyyaa jalqabaa dura jira.',
  unavailable: 'Daangaan kun guyyaa hin argamne of keessaa qaba.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Yeroo filadhu',
  clear: 'Haqi',
  timeList: 'Yeroowwan',
  rangeUnderflow: 'Yeroo {min} ykn isaa booda filadhu.',
  rangeOverflow: 'Yeroo {max} ykn isaa dura filadhu.',
  unavailable: 'Yeroon kun hin argamu.',
});
