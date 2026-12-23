// Uzbek (Latin) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Oldingi oy',
  nextMonth: 'Keyingi oy',
  previousYear: 'Oldingi yil',
  nextYear: 'Keyingi yil',
  previousDecade: 'Oldingi oʻn yillik',
  nextDecade: 'Keyingi oʻn yillik',
  today: 'Bugun',
  quarterLabel: '{quarter}-chorak',
  weekNumber: 'Hafta',
  weekNumberHeader: 'Hafta raqami',
  weekNumberLabel: 'Hafta {week}',
  rangeStartSelected: 'Boshlanish sanasi tanlandi: {date}',
  rangeEndSelected: 'Tugash sanasi tanlandi: {date}',
  selectedRange: '{start} – {end}, {count} kun',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  // yil, oy, kun.
  yearPlaceholder: 'yyyy',
  quarterPlaceholder: '–',
  monthPlaceholder: 'oo',
  weekPlaceholder: '––',
  dayPlaceholder: 'kk',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // tushdan oldin / tushdan keyin.
  dayPeriodPlaceholder: 'TO',
  yearLabel: 'yil',
  quarterLabel: 'chorak',
  monthLabel: 'oy',
  weekLabel: 'hafta',
  dayLabel: 'kun',
  hourLabel: 'soat',
  minuteLabel: 'daqiqa',
  secondLabel: 'soniya',
  dayPeriodLabel: 'TO/TK',
  empty: 'Boʻsh',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Sanani tanlang',
  chooseDateTime: 'Sana va vaqtni tanlang',
  clear: 'Tozalash',
  close: 'Yopish',
  time: 'Vaqt',
  timeList: 'Vaqtlar',
  rangeUnderflow: 'Eng erta sana: {min}.',
  rangeOverflow: 'Eng kech sana: {max}.',
  unavailable: 'Bu sana mavjud emas.',
  now: 'Hozir',
  apply: 'Qoʻllash',
  cancel: 'Bekor qilish',
  presets: 'Tayyor variantlar',
  removeDate: 'Olib tashlash: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Sanalar oraligʻini tanlang',
  startDate: 'Boshlanish sanasi',
  endDate: 'Tugash sanasi',
  startTime: 'Boshlanish vaqti',
  endTime: 'Tugash vaqti',
  presets: 'Tayyor oraliqlar',
  apply: 'Qoʻllash',
  cancel: 'Bekor qilish',
  clear: 'Tozalash',
  selectedDays: '{count} kun',
  noRange: 'Oraliq tanlanmagan',
  rangeUnderflow: 'Eng erta sana: {min}.',
  rangeOverflow: 'Eng kech sana: {max}.',
  tooShort: 'Kamida {min} kun tanlang.',
  tooLong: 'Koʻpi bilan {max} kun tanlang.',
  reversed: 'Tugash sanasi boshlanish sanasidan oldin.',
  unavailable: 'Oraliqda mavjud boʻlmagan sana bor.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Vaqtni tanlang',
  clear: 'Tozalash',
  timeList: 'Vaqtlar',
  rangeUnderflow: 'Eng erta vaqt: {min}.',
  rangeOverflow: 'Eng kech vaqt: {max}.',
  unavailable: 'Bu vaqt mavjud emas.',
  now: 'Hozir',
  apply: 'Qoʻllash',
  cancel: 'Bekor qilish',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Vaqtni tanlang',
  startTime: 'Boshlanish vaqti',
  endTime: 'Tugash vaqti',
  apply: 'Qoʻllash',
  cancel: 'Bekor qilish',
  clear: 'Tozalash',
  now: 'Hozir',
  presets: 'Tayyor oraliqlar',
  rangeUnderflow: 'Eng erta vaqt: {min}.',
  rangeOverflow: 'Eng kech vaqt: {max}.',
  unavailable: 'Bu vaqt mavjud emas.',
});
