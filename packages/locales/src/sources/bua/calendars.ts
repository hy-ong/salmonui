// Buryat text of the @salmonui/calendars families.
// Nouns stay singular after a number, so the counts need no plural forms.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Урдахи һара',
  nextMonth: 'Удаадахи һара',
  previousYear: 'Урдахи жэл',
  nextYear: 'Удаадахи жэл',
  previousDecade: 'Урдахи арбан жэл',
  nextDecade: 'Удаадахи арбан жэл',
  today: 'Мүнөөдэр',
  weekNumber: 'Д.х.',
  weekNumberHeader: 'Долоон хоног',
  weekNumberLabel: 'Долоон хоног {week}',
  rangeStartSelected: 'Эхилхэ дата болгон шэлэгдээ: {date}',
  selectedRange: '{start} – {end}, {count} үдэр',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'жжжж',
  monthPlaceholder: 'һһ',
  dayPlaceholder: 'үү',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ҮУ',
  yearLabel: 'жэл',
  monthLabel: 'һара',
  dayLabel: 'үдэр',
  hourLabel: 'саг',
  minuteLabel: 'минута',
  secondLabel: 'секунда',
  dayPeriodLabel: 'ҮУ/ҮХ',
  empty: 'Хооһон',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Дата шэлэхэ',
  chooseDateTime: 'Дата ба саг шэлэхэ',
  clear: 'Сэбэрлэхэ',
  close: 'Хааха',
  time: 'Саг',
  timeList: 'Сагууд',
  rangeUnderflow: 'Шэлэгты: {min} али түүнһээ хойшохи.',
  rangeOverflow: 'Шэлэгты: {max} али түүнһээ урдахи.',
  unavailable: 'Энэ дата шэлэжэ болохогүй.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Датануудай хүрээ шэлэхэ',
  startDate: 'Эхилхэ дата',
  endDate: 'Түгэсхэ дата',
  presets: 'Бэлэн хубилбаринууд',
  apply: 'Хэрэглэхэ',
  cancel: 'Болюулха',
  clear: 'Сэбэрлэхэ',
  selectedDays: '{count} үдэр',
  noRange: 'Хүрээ шэлэгдээгүй',
  rangeUnderflow: 'Шэлэгты: {min} али түүнһээ хойшохи.',
  rangeOverflow: 'Шэлэгты: {max} али түүнһээ урдахи.',
  tooShort: 'Үсөөндөө {min} үдэр шэлэгты.',
  tooLong: 'Олондоо {max} үдэр шэлэгты.',
  reversed: 'Түгэсхэ дата эхилхэ датаһаа урда байна.',
  unavailable: 'Хүрээндэ шэлэжэ болохогүй дата бии.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Саг шэлэхэ',
  clear: 'Сэбэрлэхэ',
  timeList: 'Сагууд',
  rangeUnderflow: 'Шэлэгты: {min} али түүнһээ хойшохи.',
  rangeOverflow: 'Шэлэгты: {max} али түүнһээ урдахи.',
  unavailable: 'Энэ саг шэлэжэ болохогүй.',
});
