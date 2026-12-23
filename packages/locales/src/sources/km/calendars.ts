// Khmer text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ខែមុន',
  nextMonth: 'ខែបន្ទាប់',
  previousYear: 'ឆ្នាំមុន',
  nextYear: 'ឆ្នាំបន្ទាប់',
  previousDecade: 'ទសវត្សរ៍មុន',
  nextDecade: 'ទសវត្សរ៍បន្ទាប់',
  today: 'ថ្ងៃនេះ',
  quarterLabel: 'ត្រីមាសទី {quarter}',
  weekNumber: 'ស.',
  weekNumberHeader: 'សប្ដាហ៍',
  weekNumberLabel: 'សប្ដាហ៍ទី {week}',
  rangeStartSelected: 'បានជ្រើសរើស {date} ជាកាលបរិច្ឆេទចាប់ផ្ដើម',
  rangeEndSelected: 'បានជ្រើសរើស {date} ជាកាលបរិច្ឆេទបញ្ចប់',
  selectedRange: '{start} ដល់ {end}, {count} ថ្ងៃ',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ឆឆឆឆ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ខខ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ថថ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ឆ្នាំ',
  quarterLabel: 'ត្រីមាស',
  monthLabel: 'ខែ',
  weekLabel: 'សប្ដាហ៍',
  dayLabel: 'ថ្ងៃ',
  hourLabel: 'ម៉ោង',
  minuteLabel: 'នាទី',
  secondLabel: 'វិនាទី',
  dayPeriodLabel: 'ព្រឹក/ល្ងាច',
  empty: 'ទទេ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ជ្រើសរើសកាលបរិច្ឆេទ',
  chooseDateTime: 'ជ្រើសរើសកាលបរិច្ឆេទ និងម៉ោង',
  clear: 'សម្អាត',
  close: 'បិទ',
  time: 'ម៉ោង',
  timeList: 'បញ្ជីម៉ោង',
  rangeUnderflow: 'សូមជ្រើសរើស {min} ឬក្រោយនេះ។',
  rangeOverflow: 'សូមជ្រើសរើស {max} ឬមុននេះ។',
  unavailable: 'មិនអាចជ្រើសរើសកាលបរិច្ឆេទនេះបានទេ។',
  now: 'ឥឡូវនេះ',
  apply: 'អនុវត្ត',
  cancel: 'បោះបង់',
  presets: 'ជម្រើសកំណត់រួច',
  removeDate: 'ដក {date} ចេញ',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ជ្រើសរើសចន្លោះកាលបរិច្ឆេទ',
  startDate: 'កាលបរិច្ឆេទចាប់ផ្ដើម',
  endDate: 'កាលបរិច្ឆេទបញ្ចប់',
  startTime: 'ម៉ោងចាប់ផ្ដើម',
  endTime: 'ម៉ោងបញ្ចប់',
  presets: 'ជម្រើសកំណត់រួច',
  apply: 'អនុវត្ត',
  cancel: 'បោះបង់',
  clear: 'សម្អាត',
  selectedDays: '{count} ថ្ងៃ',
  noRange: 'មិនទាន់ជ្រើសរើសចន្លោះកាលបរិច្ឆេទ',
  rangeUnderflow: 'សូមជ្រើសរើស {min} ឬក្រោយនេះ។',
  rangeOverflow: 'សូមជ្រើសរើស {max} ឬមុននេះ។',
  tooShort: 'សូមជ្រើសរើសយ៉ាងតិច {min} ថ្ងៃ។',
  tooLong: 'សូមជ្រើសរើសយ៉ាងច្រើន {max} ថ្ងៃ។',
  reversed: 'កាលបរិច្ឆេទបញ្ចប់នៅមុនកាលបរិច្ឆេទចាប់ផ្ដើម។',
  unavailable: 'ចន្លោះនេះមានកាលបរិច្ឆេទដែលមិនអាចជ្រើសរើសបាន។',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ជ្រើសរើសម៉ោង',
  clear: 'សម្អាត',
  timeList: 'បញ្ជីម៉ោង',
  rangeUnderflow: 'សូមជ្រើសរើស {min} ឬក្រោយនេះ។',
  rangeOverflow: 'សូមជ្រើសរើស {max} ឬមុននេះ។',
  unavailable: 'មិនអាចជ្រើសរើសម៉ោងនេះបានទេ។',
  now: 'ឥឡូវនេះ',
  apply: 'អនុវត្ត',
  cancel: 'បោះបង់',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ជ្រើសរើសម៉ោង',
  startTime: 'ម៉ោងចាប់ផ្ដើម',
  endTime: 'ម៉ោងបញ្ចប់',
  apply: 'អនុវត្ត',
  cancel: 'បោះបង់',
  clear: 'សម្អាត',
  now: 'ឥឡូវនេះ',
  presets: 'ជម្រើសកំណត់រួច',
  rangeUnderflow: 'សូមជ្រើសរើស {min} ឬក្រោយនេះ។',
  rangeOverflow: 'សូមជ្រើសរើស {max} ឬមុននេះ។',
  unavailable: 'មិនអាចជ្រើសរើសម៉ោងនេះបានទេ។',
});
