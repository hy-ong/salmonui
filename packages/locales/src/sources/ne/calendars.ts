// Nepali text of the @salmonui/calendars families. Nouns do not change after a
// number, so most counts need no plural forms. Postpositions are written
// together with their noun, so none follows a placeholder.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'अघिल्लो महिना',
  nextMonth: 'अर्को महिना',
  previousYear: 'अघिल्लो वर्ष',
  nextYear: 'अर्को वर्ष',
  previousDecade: 'अघिल्लो दशक',
  nextDecade: 'अर्को दशक',
  today: 'आज',
  quarterLabel: 'त्रैमास {quarter}',
  weekNumber: 'ह.',
  weekNumberHeader: 'हप्ता',
  weekNumberLabel: 'हप्ता {week}',
  rangeStartSelected: 'सुरु मिति चयन गरियो: {date}',
  rangeEndSelected: 'अन्त्य मिति चयन गरियो: {date}',
  selectedRange: '{start} – {end}, {count} दिन',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'वर्ष',
  quarterPlaceholder: '–',
  monthPlaceholder: 'महिना',
  weekPlaceholder: '––',
  dayPlaceholder: 'दिन',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'पूर्वाह्न',
  yearLabel: 'वर्ष',
  quarterLabel: 'त्रैमास',
  monthLabel: 'महिना',
  weekLabel: 'हप्ता',
  dayLabel: 'दिन',
  hourLabel: 'घण्टा',
  minuteLabel: 'मिनेट',
  secondLabel: 'सेकेन्ड',
  dayPeriodLabel: 'पूर्वाह्न/अपराह्न',
  empty: 'खाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'मिति छान्नुहोस्',
  chooseDateTime: 'मिति र समय छान्नुहोस्',
  clear: 'खाली गर्नुहोस्',
  close: 'बन्द गर्नुहोस्',
  time: 'समय',
  timeList: 'समय सूची',
  rangeUnderflow: '{min} वा त्यसपछिको मिति छान्नुहोस्।',
  rangeOverflow: '{max} वा त्यसअघिको मिति छान्नुहोस्।',
  unavailable: 'यो मिति उपलब्ध छैन।',
  now: 'अहिले',
  apply: 'लागू गर्नुहोस्',
  cancel: 'रद्द गर्नुहोस्',
  presets: 'पूर्वनिर्धारित विकल्पहरू',
  removeDate: 'हटाउनुहोस्: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'मिति अवधि छान्नुहोस्',
  startDate: 'सुरु मिति',
  endDate: 'अन्त्य मिति',
  startTime: 'सुरु समय',
  endTime: 'अन्त्य समय',
  presets: 'पूर्वनिर्धारित अवधिहरू',
  apply: 'लागू गर्नुहोस्',
  cancel: 'रद्द गर्नुहोस्',
  clear: 'खाली गर्नुहोस्',
  selectedDays: '{count} दिन',
  noRange: 'कुनै अवधि चयन गरिएको छैन',
  rangeUnderflow: '{min} वा त्यसपछिको मिति छान्नुहोस्।',
  rangeOverflow: '{max} वा त्यसअघिको मिति छान्नुहोस्।',
  tooShort: 'कम्तीमा {min} दिन छान्नुहोस्।',
  tooLong: 'बढीमा {max} दिन छान्नुहोस्।',
  reversed: 'अन्त्य मिति सुरु मितिभन्दा अघि छ।',
  unavailable: 'यस अवधिमा उपलब्ध नभएको मिति पनि पर्छ।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'समय छान्नुहोस्',
  clear: 'खाली गर्नुहोस्',
  timeList: 'समय सूची',
  rangeUnderflow: '{min} वा त्यसपछिको समय छान्नुहोस्।',
  rangeOverflow: '{max} वा त्यसअघिको समय छान्नुहोस्।',
  unavailable: 'यो समय उपलब्ध छैन।',
  now: 'अहिले',
  apply: 'लागू गर्नुहोस्',
  cancel: 'रद्द गर्नुहोस्',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'समय छान्नुहोस्',
  startTime: 'सुरु समय',
  endTime: 'अन्त्य समय',
  apply: 'लागू गर्नुहोस्',
  cancel: 'रद्द गर्नुहोस्',
  clear: 'खाली गर्नुहोस्',
  now: 'अहिले',
  presets: 'पूर्वनिर्धारित अवधिहरू',
  rangeUnderflow: '{min} वा त्यसपछिको समय छान्नुहोस्।',
  rangeOverflow: '{max} वा त्यसअघिको समय छान्नुहोस्।',
  unavailable: 'यो समय उपलब्ध छैन।',
});
