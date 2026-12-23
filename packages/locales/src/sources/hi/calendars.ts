// Hindi text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पिछला महीना',
  nextMonth: 'अगला महीना',
  previousYear: 'पिछला साल',
  nextYear: 'अगला साल',
  previousDecade: 'पिछला दशक',
  nextDecade: 'अगला दशक',
  today: 'आज',
  quarterLabel: 'तिमाही {quarter}',
  weekNumber: 'स.',
  weekNumberHeader: 'सप्ताह',
  weekNumberLabel: 'सप्ताह {week}',
  rangeStartSelected: 'आरंभ तारीख चुनी गई: {date}',
  rangeEndSelected: 'समाप्ति तारीख चुनी गई: {date}',
  selectedRange: '{start} से {end} तक, {count} दिन',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'साल',
  quarterPlaceholder: '–',
  monthPlaceholder: 'माह',
  weekPlaceholder: '––',
  dayPlaceholder: 'दिन',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'am',
  yearLabel: 'साल',
  quarterLabel: 'तिमाही',
  monthLabel: 'महीना',
  weekLabel: 'सप्ताह',
  dayLabel: 'दिन',
  hourLabel: 'घंटा',
  minuteLabel: 'मिनट',
  secondLabel: 'सेकंड',
  dayPeriodLabel: 'am/pm',
  empty: 'खाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख चुनें',
  chooseDateTime: 'तारीख और समय चुनें',
  clear: 'साफ़ करें',
  close: 'बंद करें',
  time: 'समय',
  timeList: 'समय की सूची',
  rangeUnderflow: '{min} या उसके बाद का मान चुनें।',
  rangeOverflow: '{max} या उससे पहले का मान चुनें।',
  unavailable: 'यह तारीख उपलब्ध नहीं है।',
  now: 'अभी',
  apply: 'लागू करें',
  cancel: 'रद्द करें',
  presets: 'पहले से तय विकल्प',
  removeDate: 'हटाएँ: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारीख की सीमा चुनें',
  startDate: 'आरंभ तारीख',
  endDate: 'समाप्ति तारीख',
  startTime: 'आरंभ समय',
  endTime: 'समाप्ति समय',
  presets: 'पहले से तय सीमाएँ',
  apply: 'लागू करें',
  cancel: 'रद्द करें',
  clear: 'साफ़ करें',
  selectedDays: '{count} दिन',
  noRange: 'कोई सीमा नहीं चुनी गई',
  rangeUnderflow: '{min} या उसके बाद की तारीख चुनें।',
  rangeOverflow: '{max} या उससे पहले की तारीख चुनें।',
  tooShort: 'कम से कम {min} दिन चुनें।',
  tooLong: 'ज़्यादा से ज़्यादा {max} दिन चुनें।',
  reversed: 'समाप्ति तारीख, आरंभ तारीख से पहले है।',
  unavailable: 'इस सीमा में एक ऐसी तारीख है जो उपलब्ध नहीं है।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'समय चुनें',
  clear: 'साफ़ करें',
  timeList: 'समय की सूची',
  rangeUnderflow: '{min} या उसके बाद का समय चुनें।',
  rangeOverflow: '{max} या उससे पहले का समय चुनें।',
  unavailable: 'यह समय उपलब्ध नहीं है।',
  now: 'अभी',
  apply: 'लागू करें',
  cancel: 'रद्द करें',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'समय चुनें',
  startTime: 'आरंभ समय',
  endTime: 'समाप्ति समय',
  apply: 'लागू करें',
  cancel: 'रद्द करें',
  clear: 'साफ़ करें',
  now: 'अभी',
  presets: 'पहले से तय सीमाएँ',
  rangeUnderflow: '{min} या उसके बाद का समय चुनें।',
  rangeOverflow: '{max} या उससे पहले का समय चुनें।',
  unavailable: 'यह समय उपलब्ध नहीं है।',
});
