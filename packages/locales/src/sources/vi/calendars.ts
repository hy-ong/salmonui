// Vietnamese text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Tháng trước',
  nextMonth: 'Tháng sau',
  previousYear: 'Năm trước',
  nextYear: 'Năm sau',
  previousDecade: 'Thập kỷ trước',
  nextDecade: 'Thập kỷ sau',
  today: 'Hôm nay',
  quarterLabel: 'Q{quarter}',
  weekNumber: 'Tu.',
  weekNumberHeader: 'Tuần',
  weekNumberLabel: 'Tuần {week}',
  rangeStartSelected: 'Đã chọn {date} làm ngày bắt đầu',
  rangeEndSelected: 'Đã chọn {date} làm ngày kết thúc',
  selectedRange: '{start} đến {end}, {count} ngày',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'nnnn',
  quarterPlaceholder: '–',
  monthPlaceholder: 'tt',
  weekPlaceholder: '––',
  dayPlaceholder: 'nn',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'SA',
  yearLabel: 'năm',
  quarterLabel: 'quý',
  monthLabel: 'tháng',
  weekLabel: 'tuần',
  dayLabel: 'ngày',
  hourLabel: 'giờ',
  minuteLabel: 'phút',
  secondLabel: 'giây',
  dayPeriodLabel: 'SA/CH',
  empty: 'Trống',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Chọn ngày',
  chooseDateTime: 'Chọn ngày và giờ',
  clear: 'Xóa',
  close: 'Đóng',
  time: 'Giờ',
  timeList: 'Danh sách giờ',
  rangeUnderflow: 'Hãy chọn {min} trở về sau.',
  rangeOverflow: 'Hãy chọn {max} trở về trước.',
  unavailable: 'Không thể chọn ngày này.',
  now: 'Bây giờ',
  apply: 'Áp dụng',
  cancel: 'Hủy',
  presets: 'Khoảng có sẵn',
  removeDate: 'Gỡ bỏ {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Chọn khoảng ngày',
  startDate: 'Ngày bắt đầu',
  endDate: 'Ngày kết thúc',
  startTime: 'Giờ bắt đầu',
  endTime: 'Giờ kết thúc',
  presets: 'Khoảng có sẵn',
  apply: 'Áp dụng',
  cancel: 'Hủy',
  clear: 'Xóa',
  selectedDays: '{count} ngày',
  noRange: 'Chưa chọn khoảng ngày',
  rangeUnderflow: 'Hãy chọn {min} trở về sau.',
  rangeOverflow: 'Hãy chọn {max} trở về trước.',
  tooShort: 'Hãy chọn ít nhất {min} ngày.',
  tooLong: 'Hãy chọn tối đa {max} ngày.',
  reversed: 'Ngày kết thúc sớm hơn ngày bắt đầu.',
  unavailable: 'Khoảng đã chọn có ngày không thể chọn.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Chọn giờ',
  clear: 'Xóa',
  timeList: 'Danh sách giờ',
  rangeUnderflow: 'Hãy chọn {min} trở về sau.',
  rangeOverflow: 'Hãy chọn {max} trở về trước.',
  unavailable: 'Không thể chọn giờ này.',
  now: 'Bây giờ',
  apply: 'Áp dụng',
  cancel: 'Hủy',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Chọn giờ',
  startTime: 'Giờ bắt đầu',
  endTime: 'Giờ kết thúc',
  apply: 'Áp dụng',
  cancel: 'Hủy',
  clear: 'Xóa',
  now: 'Bây giờ',
  presets: 'Khoảng có sẵn',
  rangeUnderflow: 'Hãy chọn {min} trở về sau.',
  rangeOverflow: 'Hãy chọn {max} trở về trước.',
  unavailable: 'Không thể chọn giờ này.',
});
