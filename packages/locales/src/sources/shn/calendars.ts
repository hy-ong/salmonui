// Shan text of the @salmonui/calendars families. Shan has no plural forms,
// so every count uses "other".

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'လိူၼ်ပူၼ်ႉမႃး',
  nextMonth: 'လိူၼ်ၼႃႈ',
  previousYear: 'ပီပူၼ်ႉမႃး',
  nextYear: 'ပီၼႃႈ',
  previousDecade: 'သိပ်းပီ ပူၼ်ႉမႃး',
  nextDecade: 'သိပ်းပီ ၼႃႈ',
  today: 'မိူဝ်ႈၼႆႉ',
  weekNumber: 'ဝူင်ႈ',
  weekNumberHeader: 'ဝူင်ႈ',
  weekNumberLabel: 'ဝူင်ႈ {week}',
  rangeStartSelected: 'လိူၵ်ႈ {date} ပဵၼ် ဝၼ်းတႄႇ ယဝ်ႉ',
  selectedRange: { other: '{start} ထိုင် {end}၊ {count} ဝၼ်း' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ပပပပ',
  monthPlaceholder: 'လလ',
  dayPlaceholder: 'ဝဝ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ၵၢင်ၼႂ်',
  yearLabel: 'ပီ',
  monthLabel: 'လိူၼ်',
  dayLabel: 'ဝၼ်း',
  hourLabel: 'မူင်း',
  minuteLabel: 'မိၼိတ်ႉ',
  secondLabel: 'သႅၵ်ႉၵၢၼ်ႉ',
  dayPeriodLabel: 'ၶၢဝ်းယၢမ်းဝၼ်း',
  empty: 'ပဝ်ႇ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'လိူၵ်ႈဝၼ်းထီ',
  chooseDateTime: 'လိူၵ်ႈဝၼ်းထီ လႄႈ ၶၢဝ်းယၢမ်း',
  clear: 'လၢင်ႉပႅတ်ႈ',
  close: 'ပိၵ်ႉ',
  time: 'ၶၢဝ်းယၢမ်း',
  timeList: 'သဵၼ်ႈမၢႆ ၶၢဝ်းယၢမ်း',
  rangeUnderflow: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ {min} ႁိုဝ် ဝၢႆးလင်မၼ်း။',
  rangeOverflow: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ {max} ႁိုဝ် ဢွၼ်ၼႃႈမၼ်း။',
  unavailable: 'ဝၼ်းထီၼႆႉ လိူၵ်ႈဢမ်ႇလႆႈ။',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'လိူၵ်ႈ ၶၢဝ်းဝၼ်းထီ',
  startDate: 'ဝၼ်းတႄႇ',
  endDate: 'ဝၼ်းသုတ်း',
  presets: 'တၢင်းလိူၵ်ႈ ဢၼ်ၸတ်းဝႆႉ',
  apply: 'ၸႂ်ႉ',
  cancel: 'ယႃႉပႅတ်ႈ',
  clear: 'လၢင်ႉပႅတ်ႈ',
  selectedDays: { other: '{count} ဝၼ်း' },
  noRange: 'ပႆႇလိူၵ်ႈ ၶၢဝ်းဝၼ်းထီ',
  rangeUnderflow: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ {min} ႁိုဝ် ဝၢႆးလင်မၼ်း။',
  rangeOverflow: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ {max} ႁိုဝ် ဢွၼ်ၼႃႈမၼ်း။',
  tooShort: { other: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ ဢေႇသုတ်း {min} ဝၼ်း။' },
  tooLong: { other: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ ၼမ်သုတ်း {max} ဝၼ်း။' },
  reversed: 'ဝၼ်းသုတ်း မီးဢွၼ်ၼႃႈ ဝၼ်းတႄႇ။',
  unavailable: 'ၼႂ်းၶၢဝ်းၼႆႉ မီးဝၼ်းထီ ဢၼ်လိူၵ်ႈဢမ်ႇလႆႈ။',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'လိူၵ်ႈၶၢဝ်းယၢမ်း',
  clear: 'လၢင်ႉပႅတ်ႈ',
  timeList: 'သဵၼ်ႈမၢႆ ၶၢဝ်းယၢမ်း',
  rangeUnderflow: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ {min} ႁိုဝ် ဝၢႆးလင်မၼ်း။',
  rangeOverflow: 'ၶႅၼ်းတေႃႈ လိူၵ်ႈ {max} ႁိုဝ် ဢွၼ်ၼႃႈမၼ်း။',
  unavailable: 'ၶၢဝ်းယၢမ်းၼႆႉ လိူၵ်ႈဢမ်ႇလႆႈ။',
});
