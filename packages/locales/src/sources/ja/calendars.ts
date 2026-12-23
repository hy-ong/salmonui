// ja text of the @salmonui/calendars families (see ../ja.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: '前月',
  nextMonth: '翌月',
  previousYear: '前年',
  nextYear: '翌年',
  previousDecade: '前の10年',
  nextDecade: '次の10年',
  today: '今日',
  quarterLabel: '第 {quarter} 四半期',
  weekNumber: '週',
  weekNumberHeader: '週番号',
  weekNumberLabel: '第 {week} 週',
  rangeStartSelected: '開始日に {date} を選択しました',
  rangeEndSelected: '終了日に {date} を選択しました',
  selectedRange: '{start} から {end} まで、{count} 日間',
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
  dayPeriodPlaceholder: '午前',
  yearLabel: '年',
  quarterLabel: '四半期',
  monthLabel: '月',
  weekLabel: '週',
  dayLabel: '日',
  hourLabel: '時',
  minuteLabel: '分',
  secondLabel: '秒',
  dayPeriodLabel: '午前/午後',
  empty: '未入力',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: '日付を選択',
  chooseDateTime: '日付と時刻を選択',
  clear: 'クリア',
  close: '閉じる',
  time: '時刻',
  timeList: '時刻の選択肢',
  rangeUnderflow: '{min} 以降の日付を選択してください。',
  rangeOverflow: '{max} 以前の日付を選択してください。',
  unavailable: 'この日付は選択できません。',
  now: '現在',
  apply: '適用',
  cancel: 'キャンセル',
  presets: 'クイック選択',
  removeDate: '{date} を削除',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '期間を選択',
  startDate: '開始日',
  endDate: '終了日',
  startTime: '開始時刻',
  endTime: '終了時刻',
  presets: 'クイック選択',
  apply: '適用',
  cancel: 'キャンセル',
  clear: 'クリア',
  selectedDays: '{count} 日間',
  noRange: '期間が選択されていません',
  rangeUnderflow: '{min} 以降の日付を選択してください。',
  rangeOverflow: '{max} 以前の日付を選択してください。',
  tooShort: '{min} 日以上を選択してください。',
  tooLong: '選択できるのは {max} 日までです。',
  reversed: '終了日が開始日より前です。',
  unavailable: '選択できない日付が期間に含まれています。',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: '時刻を選択',
  clear: 'クリア',
  timeList: '時刻の選択肢',
  rangeUnderflow: '{min} 以降の時刻を選択してください。',
  rangeOverflow: '{max} 以前の時刻を選択してください。',
  unavailable: 'この時刻は選択できません。',
  now: '現在',
  apply: '適用',
  cancel: 'キャンセル',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '時刻を選択',
  startTime: '開始時刻',
  endTime: '終了時刻',
  apply: '適用',
  cancel: 'キャンセル',
  clear: 'クリア',
  now: '現在',
  presets: 'クイック選択',
  rangeUnderflow: '{min} 以降の時刻を選択してください。',
  rangeOverflow: '{max} 以前の時刻を選択してください。',
  unavailable: 'この時刻は選択できません。',
});
