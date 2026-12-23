// zh-CN text of the @salmonui/calendars families (see ../zh-CN.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: '上个月',
  nextMonth: '下个月',
  previousYear: '上一年',
  nextYear: '下一年',
  previousDecade: '前十年',
  nextDecade: '后十年',
  today: '今天',
  quarterLabel: '第 {quarter} 季度',
  weekNumber: '周',
  weekNumberHeader: '周次',
  weekNumberLabel: '第 {week} 周',
  rangeStartSelected: '已选择 {date} 为开始日期',
  rangeEndSelected: '已选择 {date} 为结束日期',
  selectedRange: '{start} 至 {end}，共 {count} 天',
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
  dayPeriodPlaceholder: '上午',
  yearLabel: '年',
  quarterLabel: '季度',
  monthLabel: '月',
  weekLabel: '周',
  dayLabel: '日',
  hourLabel: '时',
  minuteLabel: '分',
  secondLabel: '秒',
  dayPeriodLabel: '上午/下午',
  empty: '空',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: '选择日期',
  chooseDateTime: '选择日期和时间',
  clear: '清除',
  close: '关闭',
  time: '时间',
  timeList: '时间选项',
  rangeUnderflow: '请选择 {min} 或之后的日期。',
  rangeOverflow: '请选择 {max} 或之前的日期。',
  unavailable: '无法选择此日期。',
  now: '现在',
  apply: '应用',
  cancel: '取消',
  presets: '快速选择',
  removeDate: '移除 {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '选择日期范围',
  startDate: '起始日期',
  endDate: '结束日期',
  startTime: '开始时间',
  endTime: '结束时间',
  presets: '快速选择',
  apply: '应用',
  cancel: '取消',
  clear: '清除',
  selectedDays: '{count} 天',
  noRange: '尚未选择范围',
  rangeUnderflow: '请选择 {min} 或之后的日期。',
  rangeOverflow: '请选择 {max} 或之前的日期。',
  tooShort: '请至少选择 {min} 天。',
  tooLong: '最多只能选择 {max} 天。',
  reversed: '结束日期早于起始日期。',
  unavailable: '此范围包含无法选择的日期。',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: '选择时间',
  clear: '清除',
  timeList: '时间选项',
  rangeUnderflow: '请选择 {min} 或之后的时间。',
  rangeOverflow: '请选择 {max} 或之前的时间。',
  unavailable: '无法选择此时间。',
  now: '现在',
  apply: '应用',
  cancel: '取消',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '选择时间',
  startTime: '开始时间',
  endTime: '结束时间',
  apply: '应用',
  cancel: '取消',
  clear: '清除',
  now: '现在',
  presets: '快速选择',
  rangeUnderflow: '请选择 {min} 或之后的时间。',
  rangeOverflow: '请选择 {max} 或之前的时间。',
  unavailable: '无法选择此时间。',
});
