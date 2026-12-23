// Azerbaijani (Latin script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Əvvəlki ay',
  nextMonth: 'Növbəti ay',
  previousYear: 'Əvvəlki il',
  nextYear: 'Növbəti il',
  previousDecade: 'Əvvəlki onillik',
  nextDecade: 'Növbəti onillik',
  today: 'Bu gün',
  quarterLabel: 'Rüb {quarter}',
  weekNumber: 'Hft',
  weekNumberHeader: 'Həftə',
  weekNumberLabel: 'Həftə {week}',
  rangeStartSelected: 'Başlanğıc tarixi seçildi: {date}',
  rangeEndSelected: 'Bitmə tarixi seçildi: {date}',
  selectedRange: '{start} – {end}, {count} gün',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'iiii',
  quarterPlaceholder: '–',
  monthPlaceholder: 'aa',
  weekPlaceholder: '––',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'il',
  quarterLabel: 'rüb',
  monthLabel: 'ay',
  weekLabel: 'həftə',
  dayLabel: 'gün',
  hourLabel: 'saat',
  minuteLabel: 'dəqiqə',
  secondLabel: 'saniyə',
  dayPeriodLabel: 'AM/PM',
  empty: 'Boş',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Tarix seç',
  chooseDateTime: 'Tarix və vaxt seç',
  clear: 'Təmizlə',
  close: 'Bağla',
  time: 'Vaxt',
  timeList: 'Vaxtlar',
  rangeUnderflow: '{min} və ya daha sonrasını seçin.',
  rangeOverflow: '{max} və ya daha əvvəlini seçin.',
  unavailable: 'Bu tarixi seçmək mümkün deyil.',
  now: 'İndi',
  apply: 'Tətbiq et',
  cancel: 'Ləğv et',
  presets: 'Hazır aralıqlar',
  removeDate: 'Sil: {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Tarix aralığı seç',
  startDate: 'Başlanğıc tarixi',
  endDate: 'Bitmə tarixi',
  startTime: 'Başlanğıc vaxtı',
  endTime: 'Bitmə vaxtı',
  presets: 'Hazır aralıqlar',
  apply: 'Tətbiq et',
  cancel: 'Ləğv et',
  clear: 'Təmizlə',
  selectedDays: '{count} gün',
  noRange: 'Aralıq seçilməyib',
  rangeUnderflow: '{min} və ya daha sonrasını seçin.',
  rangeOverflow: '{max} və ya daha əvvəlini seçin.',
  tooShort: 'Ən azı {min} gün seçin.',
  tooLong: 'Ən çoxu {max} gün seçin.',
  reversed: 'Bitmə tarixi başlanğıc tarixindən əvvəldir.',
  unavailable: 'Aralıqda seçilməsi mümkün olmayan tarix var.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vaxt seç',
  clear: 'Təmizlə',
  timeList: 'Vaxtlar',
  rangeUnderflow: '{min} və ya daha sonrasını seçin.',
  rangeOverflow: '{max} və ya daha əvvəlini seçin.',
  unavailable: 'Bu vaxtı seçmək mümkün deyil.',
  now: 'İndi',
  apply: 'Tətbiq et',
  cancel: 'Ləğv et',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vaxt seç',
  startTime: 'Başlanğıc vaxtı',
  endTime: 'Bitmə vaxtı',
  apply: 'Tətbiq et',
  cancel: 'Ləğv et',
  clear: 'Təmizlə',
  now: 'İndi',
  presets: 'Hazır aralıqlar',
  rangeUnderflow: '{min} və ya daha sonrasını seçin.',
  rangeOverflow: '{max} və ya daha əvvəlini seçin.',
  unavailable: 'Bu vaxtı seçmək mümkün deyil.',
});
