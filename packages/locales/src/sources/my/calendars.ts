// Burmese text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ယခင်လ',
  nextMonth: 'နောက်လ',
  previousYear: 'ယခင်နှစ်',
  nextYear: 'နောက်နှစ်',
  previousDecade: 'ယခင်ဆယ်စုနှစ်',
  nextDecade: 'နောက်ဆယ်စုနှစ်',
  today: 'ယနေ့',
  quarterLabel: 'သုံးလပတ် {quarter}',
  weekNumber: 'ပတ်',
  weekNumberHeader: 'ရက်သတ္တပတ်',
  weekNumberLabel: 'ရက်သတ္တပတ် {week}',
  rangeStartSelected: 'စတင်ရက်အဖြစ် {date} ကို ရွေးထားသည်',
  rangeEndSelected: 'ပြီးဆုံးရက်အဖြစ် {date} ကို ရွေးထားသည်',
  selectedRange: '{start} မှ {end} အထိ၊ {count} ရက်',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'နှစ်',
  quarterPlaceholder: '–',
  monthPlaceholder: 'လ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ရက်',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'နံနက်',
  yearLabel: 'နှစ်',
  quarterLabel: 'သုံးလပတ်',
  monthLabel: 'လ',
  weekLabel: 'ပတ်',
  dayLabel: 'ရက်',
  hourLabel: 'နာရီ',
  minuteLabel: 'မိနစ်',
  secondLabel: 'စက္ကန့်',
  dayPeriodLabel: 'နံနက်/ညနေ',
  empty: 'ဗလာ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ရက်စွဲ ရွေးရန်',
  chooseDateTime: 'ရက်စွဲနှင့် အချိန် ရွေးရန်',
  clear: 'ရှင်းရန်',
  close: 'ပိတ်ရန်',
  time: 'အချိန်',
  timeList: 'အချိန်စာရင်း',
  rangeUnderflow: '{min} သို့မဟုတ် ထို့နောက်ပိုင်းကို ရွေးပါ။',
  rangeOverflow: '{max} သို့မဟုတ် ထို့မတိုင်မီကို ရွေးပါ။',
  unavailable: 'ဤရက်စွဲကို ရွေး၍မရပါ။',
  now: 'ယခု',
  apply: 'အသုံးပြုရန်',
  cancel: 'မလုပ်တော့ပါ',
  presets: 'ကြိုတင်သတ်မှတ်ချက်များ',
  removeDate: 'ဖယ်ရှားရန်: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ရက်စွဲအပိုင်းအခြား ရွေးရန်',
  startDate: 'စတင်ရက်',
  endDate: 'ပြီးဆုံးရက်',
  startTime: 'စတင်ချိန်',
  endTime: 'ပြီးဆုံးချိန်',
  presets: 'ကြိုတင်သတ်မှတ်ချက်များ',
  apply: 'အသုံးပြုရန်',
  cancel: 'မလုပ်တော့ပါ',
  clear: 'ရှင်းရန်',
  selectedDays: '{count} ရက်',
  noRange: 'အပိုင်းအခြား ရွေးမထားပါ',
  rangeUnderflow: '{min} သို့မဟုတ် ထို့နောက်ပိုင်းကို ရွေးပါ။',
  rangeOverflow: '{max} သို့မဟုတ် ထို့မတိုင်မီကို ရွေးပါ။',
  tooShort: 'အနည်းဆုံး {min} ရက် ရွေးပါ။',
  tooLong: 'အများဆုံး {max} ရက်သာ ရွေးပါ။',
  reversed: 'ပြီးဆုံးရက်သည် စတင်ရက်ထက် စောနေသည်။',
  unavailable: 'ဤအပိုင်းအခြားတွင် ရွေး၍မရသော ရက်စွဲ ပါဝင်နေသည်။',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'အချိန် ရွေးရန်',
  clear: 'ရှင်းရန်',
  timeList: 'အချိန်စာရင်း',
  rangeUnderflow: '{min} သို့မဟုတ် ထို့နောက်ပိုင်းကို ရွေးပါ။',
  rangeOverflow: '{max} သို့မဟုတ် ထို့မတိုင်မီကို ရွေးပါ။',
  unavailable: 'ဤအချိန်ကို ရွေး၍မရပါ။',
  now: 'ယခု',
  apply: 'အသုံးပြုရန်',
  cancel: 'မလုပ်တော့ပါ',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'အချိန် ရွေးရန်',
  startTime: 'စတင်ချိန်',
  endTime: 'ပြီးဆုံးချိန်',
  apply: 'အသုံးပြုရန်',
  cancel: 'မလုပ်တော့ပါ',
  clear: 'ရှင်းရန်',
  now: 'ယခု',
  presets: 'ကြိုတင်သတ်မှတ်ချက်များ',
  rangeUnderflow: '{min} သို့မဟုတ် ထို့နောက်ပိုင်းကို ရွေးပါ။',
  rangeOverflow: '{max} သို့မဟုတ် ထို့မတိုင်မီကို ရွေးပါ။',
  unavailable: 'ဤအချိန်ကို ရွေး၍မရပါ။',
});
