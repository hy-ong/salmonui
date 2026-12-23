// ko text of the @salmonui/calendars families (see ../ko.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: '이전 달',
  nextMonth: '다음 달',
  previousYear: '이전 해',
  nextYear: '다음 해',
  previousDecade: '이전 10년',
  nextDecade: '다음 10년',
  today: '오늘',
  quarterLabel: '{quarter}분기',
  weekNumber: '주',
  weekNumberHeader: '주차',
  weekNumberLabel: '{week}주차',
  rangeStartSelected: '{date}을(를) 시작일로 선택했습니다',
  rangeEndSelected: '{date}을(를) 종료일로 선택했습니다',
  selectedRange: '{start}부터 {end}까지, {count}일',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: '년',
  quarterPlaceholder: '–',
  monthPlaceholder: '월',
  weekPlaceholder: '––',
  dayPlaceholder: '일',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: '오전',
  yearLabel: '년',
  quarterLabel: '분기',
  monthLabel: '월',
  weekLabel: '주',
  dayLabel: '일',
  hourLabel: '시',
  minuteLabel: '분',
  secondLabel: '초',
  dayPeriodLabel: '오전/오후',
  empty: '비어 있음',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: '날짜 선택',
  chooseDateTime: '날짜 및 시간 선택',
  clear: '지우기',
  close: '닫기',
  time: '시간',
  timeList: '시간 목록',
  rangeUnderflow: '{min} 또는 그 이후 날짜를 선택하세요.',
  rangeOverflow: '{max} 또는 그 이전 날짜를 선택하세요.',
  unavailable: '선택할 수 없는 날짜입니다.',
  now: '지금',
  apply: '적용',
  cancel: '취소',
  presets: '빠른 선택',
  removeDate: '{date} 제거',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '날짜 범위 선택',
  startDate: '시작일',
  endDate: '종료일',
  startTime: '시작 시간',
  endTime: '종료 시간',
  presets: '빠른 선택',
  apply: '적용',
  cancel: '취소',
  clear: '지우기',
  selectedDays: '{count}일',
  noRange: '선택한 범위가 없습니다',
  rangeUnderflow: '{min} 또는 그 이후 날짜를 선택하세요.',
  rangeOverflow: '{max} 또는 그 이전 날짜를 선택하세요.',
  tooShort: '{min}일 이상 선택하세요.',
  tooLong: '최대 {max}일까지 선택할 수 있습니다.',
  reversed: '종료일이 시작일보다 빠릅니다.',
  unavailable: '선택할 수 없는 날짜가 범위에 포함되어 있습니다.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: '시간 선택',
  clear: '지우기',
  timeList: '시간 목록',
  rangeUnderflow: '{min} 또는 그 이후 시간을 선택하세요.',
  rangeOverflow: '{max} 또는 그 이전 시간을 선택하세요.',
  unavailable: '선택할 수 없는 시간입니다.',
  now: '지금',
  apply: '적용',
  cancel: '취소',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: '시간 선택',
  startTime: '시작 시간',
  endTime: '종료 시간',
  apply: '적용',
  cancel: '취소',
  clear: '지우기',
  now: '지금',
  presets: '빠른 선택',
  rangeUnderflow: '{min} 또는 그 이후 시간을 선택하세요.',
  rangeOverflow: '{max} 또는 그 이전 시간을 선택하세요.',
  unavailable: '선택할 수 없는 시간입니다.',
});
