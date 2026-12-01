// Dogri text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पिछला म्हीना',
  nextMonth: 'अगला म्हीना',
  previousYear: 'पिछला ब’रा',
  nextYear: 'अगला ब’रा',
  previousDecade: 'पिछला दहाका',
  nextDecade: 'अगला दहाका',
  today: 'अज्ज',
  weekNumber: 'हफ्ता',
  weekNumberHeader: 'हफ्ता',
  weekNumberLabel: 'हफ्ता {week}',
  rangeStartSelected: 'शुरू दी तरीक चुनी गेई: {date}',
  selectedRange: { one: '{start} थमां {end} तगर, {count} दिन', other: '{start} थमां {end} तगर, {count} दिन' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'बबबब',
  monthPlaceholder: 'मम',
  dayPlaceholder: 'दद',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'सवेर',
  yearLabel: 'ब’रा',
  monthLabel: 'म्हीना',
  dayLabel: 'दिन',
  hourLabel: 'घैंटा',
  minuteLabel: 'मिंट',
  secondLabel: 'सकैंट',
  dayPeriodLabel: 'सवेर/बा.दपै.',
  empty: 'खाल्ली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तरीक चुनो',
  chooseDateTime: 'तरीक ते समां चुनो',
  clear: 'साफ करो',
  close: 'बंद करो',
  time: 'समां',
  timeList: 'समें',
  rangeUnderflow: '{min} जां उसदे बाद दी तरीक चुनो।',
  rangeOverflow: '{max} जां उस शा पैह्लें दी तरीक चुनो।',
  unavailable: 'एह् तरीक उपलब्ध नेईं ऐ।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तरीकें दी सीमा चुनो',
  startDate: 'शुरू दी तरीक',
  endDate: 'खीरी तरीक',
  presets: 'पैह्लें शा तैयार',
  apply: 'लागू करो',
  cancel: 'रद्द करो',
  clear: 'साफ करो',
  selectedDays: '{count} दिन',
  noRange: 'कोई सीमा नेईं चुनी गेदी',
  rangeUnderflow: '{min} जां उसदे बाद दी तरीक चुनो।',
  rangeOverflow: '{max} जां उस शा पैह्लें दी तरीक चुनो।',
  tooShort: 'घट्टोघट्ट {min} दिन चुनो।',
  tooLong: 'बद्धोबद्ध {max} दिन चुनो।',
  reversed: 'खीरी तरीक शुरू दी तरीक शा पैह्लें ऐ।',
  unavailable: 'इस सीमा च इक ऐसी तरीक ऐ जेह्ड़ी उपलब्ध नेईं ऐ।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'समां चुनो',
  clear: 'साफ करो',
  timeList: 'समें',
  rangeUnderflow: '{min} जां उसदे बाद दा समां चुनो।',
  rangeOverflow: '{max} जां उस शा पैह्लें दा समां चुनो।',
  unavailable: 'एह् समां उपलब्ध नेईं ऐ।',
});
