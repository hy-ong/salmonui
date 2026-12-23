// Cantonese (Simplified, Guangdong) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: '上个月',
  nextMonth: '下个月',
  previousYear: '上一年',
  nextYear: '下一年',
  previousDecade: '上一个十年',
  nextDecade: '下一个十年',
  today: '今日',
  quarterLabel: '第 {quarter} 季度',
  weekNumber: '周',
  weekNumberHeader: '周数',
  weekNumberLabel: '第 {week} 周',
  rangeStartSelected: '拣咗 {date} 做开始日期',
  rangeEndSelected: '拣咗 {date} 做结束日期',
  selectedRange: '由 {start} 到 {end}，一共 {count} 日',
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
  dayPeriodPlaceholder: '上昼',
  yearLabel: '年',
  quarterLabel: '季',
  monthLabel: '月',
  weekLabel: '周',
  dayLabel: '日',
  hourLabel: '时',
  minuteLabel: '分',
  secondLabel: '秒',
  dayPeriodLabel: '上昼／下昼',
  empty: '未填',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: '拣日期',
  chooseDateTime: '拣日期同时间',
  clear: '清除',
  close: '关闭',
  time: '时间',
  timeList: '时间列表',
  rangeUnderflow: '请拣 {min} 或者之后。',
  rangeOverflow: '请拣 {max} 或者之前。',
  unavailable: '呢个日期拣唔到。',
  now: '而家',
  apply: '应用',
  cancel: '取消',
  presets: '预设范围',
  removeDate: '移除 {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '拣日期范围',
  startDate: '开始日期',
  endDate: '结束日期',
  startTime: '开始时间',
  endTime: '结束时间',
  presets: '预设范围',
  apply: '应用',
  cancel: '取消',
  clear: '清除',
  selectedDays: '{count} 日',
  noRange: '仲未拣范围',
  rangeUnderflow: '请拣 {min} 或者之后。',
  rangeOverflow: '请拣 {max} 或者之前。',
  tooShort: '最少要拣 {min} 日。',
  tooLong: '最多只可以拣 {max} 日。',
  reversed: '结束日期早过开始日期。',
  unavailable: '呢个范围入面有啲日期拣唔到。',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: '拣时间',
  clear: '清除',
  timeList: '时间列表',
  rangeUnderflow: '请拣 {min} 或者之后。',
  rangeOverflow: '请拣 {max} 或者之前。',
  unavailable: '呢个时间拣唔到。',
  now: '而家',
  apply: '应用',
  cancel: '取消',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '拣时间',
  startTime: '开始时间',
  endTime: '结束时间',
  apply: '应用',
  cancel: '取消',
  clear: '清除',
  now: '而家',
  presets: '预设范围',
  rangeUnderflow: '请拣 {min} 或者之后。',
  rangeOverflow: '请拣 {max} 或者之前。',
  unavailable: '呢个时间拣唔到。',
});
