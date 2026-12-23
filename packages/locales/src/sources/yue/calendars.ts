// Cantonese (Traditional, Hong Kong) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: '上個月',
  nextMonth: '下個月',
  previousYear: '上一年',
  nextYear: '下一年',
  previousDecade: '上一個十年',
  nextDecade: '下一個十年',
  today: '今日',
  quarterLabel: '第 {quarter} 季',
  weekNumber: '週',
  weekNumberHeader: '星期數',
  weekNumberLabel: '第 {week} 個星期',
  rangeStartSelected: '揀咗 {date} 做開始日期',
  rangeEndSelected: '揀咗 {date} 做結束日期',
  selectedRange: '由 {start} 到 {end}，總共 {count} 日',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: '年',
  quarterPlaceholder: '–',
  monthPlaceholder: '月',
  weekPlaceholder: '––',
  dayPlaceholder: '日',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: '上晝',
  yearLabel: '年',
  quarterLabel: '季',
  monthLabel: '月',
  weekLabel: '週',
  dayLabel: '日',
  hourLabel: '時',
  minuteLabel: '分',
  secondLabel: '秒',
  dayPeriodLabel: '上晝／下晝',
  empty: '未填',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: '揀日期',
  chooseDateTime: '揀日期同時間',
  clear: '清除',
  close: '關閉',
  time: '時間',
  timeList: '時間清單',
  rangeUnderflow: '請揀 {min} 或者之後。',
  rangeOverflow: '請揀 {max} 或者之前。',
  unavailable: '呢個日期揀唔到。',
  now: '而家',
  apply: '套用',
  cancel: '取消',
  presets: '預設範圍',
  removeDate: '移除 {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '揀日期範圍',
  startDate: '開始日期',
  endDate: '結束日期',
  startTime: '開始時間',
  endTime: '結束時間',
  presets: '預設範圍',
  apply: '套用',
  cancel: '取消',
  clear: '清除',
  selectedDays: '{count} 日',
  noRange: '仲未揀範圍',
  rangeUnderflow: '請揀 {min} 或者之後。',
  rangeOverflow: '請揀 {max} 或者之前。',
  tooShort: '最少要揀 {min} 日。',
  tooLong: '最多只可以揀 {max} 日。',
  reversed: '結束日期早過開始日期。',
  unavailable: '呢個範圍入面有啲日期揀唔到。',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: '揀時間',
  clear: '清除',
  timeList: '時間清單',
  rangeUnderflow: '請揀 {min} 或者之後。',
  rangeOverflow: '請揀 {max} 或者之前。',
  unavailable: '呢個時間揀唔到。',
  now: '而家',
  apply: '套用',
  cancel: '取消',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '揀時間',
  startTime: '開始時間',
  endTime: '結束時間',
  apply: '套用',
  cancel: '取消',
  clear: '清除',
  now: '而家',
  presets: '預設範圍',
  rangeUnderflow: '請揀 {min} 或者之後。',
  rangeOverflow: '請揀 {max} 或者之前。',
  unavailable: '呢個時間揀唔到。',
});
