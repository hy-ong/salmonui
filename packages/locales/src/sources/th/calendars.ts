// th text of the @salmonui/calendars families (see ../th.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'เดือนก่อนหน้า',
  nextMonth: 'เดือนถัดไป',
  previousYear: 'ปีก่อนหน้า',
  nextYear: 'ปีถัดไป',
  previousDecade: 'ทศวรรษก่อนหน้า',
  nextDecade: 'ทศวรรษถัดไป',
  today: 'วันนี้',
  quarterLabel: 'ไตรมาส {quarter}',
  weekNumber: 'สป.',
  weekNumberHeader: 'สัปดาห์',
  weekNumberLabel: 'สัปดาห์ที่ {week}',
  rangeStartSelected: 'เลือก {date} เป็นวันที่เริ่มต้นแล้ว',
  rangeEndSelected: 'เลือก {date} เป็นวันที่สิ้นสุดแล้ว',
  selectedRange: '{start} ถึง {end} รวม {count} วัน',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ปปปป',
  monthPlaceholder: 'ดด',
  dayPlaceholder: 'วว',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ปี',
  monthLabel: 'เดือน',
  dayLabel: 'วัน',
  hourLabel: 'ชั่วโมง',
  minuteLabel: 'นาที',
  secondLabel: 'วินาที',
  dayPeriodLabel: 'AM/PM',
  empty: 'ว่าง',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'เลือกวันที่',
  chooseDateTime: 'เลือกวันที่และเวลา',
  clear: 'ล้าง',
  close: 'ปิด',
  time: 'เวลา',
  timeList: 'ตัวเลือกเวลา',
  rangeUnderflow: 'กรุณาเลือก {min} หรือหลังจากนั้น',
  rangeOverflow: 'กรุณาเลือก {max} หรือก่อนหน้านั้น',
  unavailable: 'ไม่สามารถเลือกวันที่นี้ได้',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'เลือกช่วงวันที่',
  startDate: 'วันที่เริ่มต้น',
  endDate: 'วันที่สิ้นสุด',
  presets: 'ตัวเลือกด่วน',
  apply: 'ใช้',
  cancel: 'ยกเลิก',
  clear: 'ล้าง',
  selectedDays: '{count} วัน',
  noRange: 'ยังไม่ได้เลือกช่วง',
  rangeUnderflow: 'กรุณาเลือก {min} หรือหลังจากนั้น',
  rangeOverflow: 'กรุณาเลือก {max} หรือก่อนหน้านั้น',
  tooShort: 'กรุณาเลือกอย่างน้อย {min} วัน',
  tooLong: 'เลือกได้ไม่เกิน {max} วัน',
  reversed: 'วันที่สิ้นสุดอยู่ก่อนวันที่เริ่มต้น',
  unavailable: 'ช่วงนี้มีวันที่ที่ไม่สามารถเลือกได้',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'เลือกเวลา',
  clear: 'ล้าง',
  timeList: 'ตัวเลือกเวลา',
  rangeUnderflow: 'กรุณาเลือก {min} หรือหลังจากนั้น',
  rangeOverflow: 'กรุณาเลือก {max} หรือก่อนหน้านั้น',
  unavailable: 'ไม่สามารถเลือกเวลานี้ได้',
});
