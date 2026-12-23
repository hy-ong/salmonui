// Lao text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ເດືອນກ່ອນ',
  nextMonth: 'ເດືອນຕໍ່ໄປ',
  previousYear: 'ປີກ່ອນ',
  nextYear: 'ປີຕໍ່ໄປ',
  previousDecade: 'ທົດສະວັດກ່ອນ',
  nextDecade: 'ທົດສະວັດຕໍ່ໄປ',
  today: 'ມື້ນີ້',
  quarterLabel: 'ໄຕມາດ {quarter}',
  weekNumber: 'ອທ.',
  weekNumberHeader: 'ອາທິດ',
  weekNumberLabel: 'ອາທິດທີ {week}',
  rangeStartSelected: 'ເລືອກ {date} ເປັນວັນທີເລີ່ມຕົ້ນແລ້ວ',
  rangeEndSelected: 'ເລືອກ {date} ເປັນວັນທີສິ້ນສຸດແລ້ວ',
  selectedRange: '{start} ຫາ {end}, {count} ມື້',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ປປປປ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ດດ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ວວ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // The day periods of `Intl`: ກ່ອນທ່ຽງ and ຫຼັງທ່ຽງ.
  dayPeriodPlaceholder: 'ກ່ອນທ່ຽງ',
  yearLabel: 'ປີ',
  quarterLabel: 'ໄຕມາດ',
  monthLabel: 'ເດືອນ',
  weekLabel: 'ອາທິດ',
  dayLabel: 'ວັນທີ',
  hourLabel: 'ຊົ່ວໂມງ',
  minuteLabel: 'ນາທີ',
  secondLabel: 'ວິນາທີ',
  dayPeriodLabel: 'ກ່ອນທ່ຽງ/ຫຼັງທ່ຽງ',
  empty: 'ຫວ່າງເປົ່າ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ເລືອກວັນທີ',
  chooseDateTime: 'ເລືອກວັນທີ ແລະ ເວລາ',
  clear: 'ລ້າງ',
  close: 'ປິດ',
  time: 'ເວລາ',
  timeList: 'ລາຍການເວລາ',
  rangeUnderflow: 'ເລືອກ {min} ຫຼື ຫຼັງຈາກນັ້ນ',
  rangeOverflow: 'ເລືອກ {max} ຫຼື ກ່ອນໜ້ານັ້ນ',
  unavailable: 'ບໍ່ສາມາດເລືອກວັນທີນີ້ໄດ້',
  now: 'ດຽວນີ້',
  apply: 'ນຳໃຊ້',
  cancel: 'ຍົກເລີກ',
  presets: 'ຕົວເລືອກທີ່ກຳນົດໄວ້',
  removeDate: 'ເອົາ {date} ອອກ',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ເລືອກຊ່ວງວັນທີ',
  startDate: 'ວັນທີເລີ່ມຕົ້ນ',
  endDate: 'ວັນທີສິ້ນສຸດ',
  startTime: 'ເວລາເລີ່ມຕົ້ນ',
  endTime: 'ເວລາສິ້ນສຸດ',
  presets: 'ຊ່ວງທີ່ກຳນົດໄວ້',
  apply: 'ນຳໃຊ້',
  cancel: 'ຍົກເລີກ',
  clear: 'ລ້າງ',
  selectedDays: '{count} ມື້',
  noRange: 'ຍັງບໍ່ໄດ້ເລືອກຊ່ວງ',
  rangeUnderflow: 'ເລືອກ {min} ຫຼື ຫຼັງຈາກນັ້ນ',
  rangeOverflow: 'ເລືອກ {max} ຫຼື ກ່ອນໜ້ານັ້ນ',
  tooShort: 'ເລືອກຢ່າງໜ້ອຍ {min} ມື້',
  tooLong: 'ເລືອກໄດ້ບໍ່ເກີນ {max} ມື້',
  reversed: 'ວັນທີສິ້ນສຸດຢູ່ກ່ອນວັນທີເລີ່ມຕົ້ນ',
  unavailable: 'ຊ່ວງນີ້ມີວັນທີທີ່ເລືອກບໍ່ໄດ້',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ເລືອກເວລາ',
  clear: 'ລ້າງ',
  timeList: 'ລາຍການເວລາ',
  rangeUnderflow: 'ເລືອກ {min} ຫຼື ຫຼັງຈາກນັ້ນ',
  rangeOverflow: 'ເລືອກ {max} ຫຼື ກ່ອນໜ້ານັ້ນ',
  unavailable: 'ບໍ່ສາມາດເລືອກເວລານີ້ໄດ້',
  now: 'ດຽວນີ້',
  apply: 'ນຳໃຊ້',
  cancel: 'ຍົກເລີກ',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ເລືອກເວລາ',
  startTime: 'ເວລາເລີ່ມຕົ້ນ',
  endTime: 'ເວລາສິ້ນສຸດ',
  apply: 'ນຳໃຊ້',
  cancel: 'ຍົກເລີກ',
  clear: 'ລ້າງ',
  now: 'ດຽວນີ້',
  presets: 'ຊ່ວງທີ່ກຳນົດໄວ້',
  rangeUnderflow: 'ເລືອກ {min} ຫຼື ຫຼັງຈາກນັ້ນ',
  rangeOverflow: 'ເລືອກ {max} ຫຼື ກ່ອນໜ້ານັ້ນ',
  unavailable: 'ບໍ່ສາມາດເລືອກເວລານີ້ໄດ້',
});
