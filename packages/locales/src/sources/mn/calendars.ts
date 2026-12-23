// Mongolian (Cyrillic script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Өмнөх сар',
  nextMonth: 'Дараагийн сар',
  previousYear: 'Өмнөх жил',
  nextYear: 'Дараагийн жил',
  previousDecade: 'Өмнөх арван жил',
  nextDecade: 'Дараагийн арван жил',
  today: 'Өнөөдөр',
  quarterLabel: 'Улирал {quarter}',
  weekNumber: '7 хоног',
  weekNumberHeader: 'Долоо хоног',
  weekNumberLabel: 'Долоо хоног {week}',
  rangeStartSelected: 'Эхлэх огноог сонгосон: {date}',
  rangeEndSelected: 'Дуусах огноог сонгосон: {date}',
  selectedRange: '{start} – {end}, {count} өдөр',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'жжжж',
  quarterPlaceholder: '–',
  monthPlaceholder: 'сс',
  weekPlaceholder: '––',
  dayPlaceholder: 'өө',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ү.ө.',
  yearLabel: 'жил',
  quarterLabel: 'улирал',
  monthLabel: 'сар',
  weekLabel: 'долоо хоног',
  dayLabel: 'өдөр',
  hourLabel: 'цаг',
  minuteLabel: 'минут',
  secondLabel: 'секунд',
  dayPeriodLabel: 'ү.ө./ү.х.',
  empty: 'Хоосон',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Огноо сонгох',
  chooseDateTime: 'Огноо, цаг сонгох',
  clear: 'Арилгах',
  close: 'Хаах',
  time: 'Цаг',
  timeList: 'Цагийн жагсаалт',
  rangeUnderflow: '{min} эсвэл түүнээс хойшхыг сонгоно уу.',
  rangeOverflow: '{max} эсвэл түүнээс өмнөхийг сонгоно уу.',
  unavailable: 'Энэ огноог сонгох боломжгүй.',
  now: 'Одоо',
  apply: 'Хэрэглэх',
  cancel: 'Цуцлах',
  presets: 'Бэлэн сонголтууд',
  removeDate: 'Хасах: {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Огнооны муж сонгох',
  startDate: 'Эхлэх огноо',
  endDate: 'Дуусах огноо',
  startTime: 'Эхлэх цаг',
  endTime: 'Дуусах цаг',
  presets: 'Бэлэн сонголтууд',
  apply: 'Хэрэглэх',
  cancel: 'Цуцлах',
  clear: 'Арилгах',
  selectedDays: '{count} өдөр',
  noRange: 'Муж сонгоогүй байна',
  rangeUnderflow: '{min} эсвэл түүнээс хойшхыг сонгоно уу.',
  rangeOverflow: '{max} эсвэл түүнээс өмнөхийг сонгоно уу.',
  tooShort: 'Хамгийн багадаа {min} өдөр сонгоно уу.',
  tooLong: 'Хамгийн ихдээ {max} өдөр сонгоно уу.',
  reversed: 'Дуусах огноо эхлэх огнооноос өмнө байна.',
  unavailable: 'Энэ мужид сонгох боломжгүй огноо орсон байна.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Цаг сонгох',
  clear: 'Арилгах',
  timeList: 'Цагийн жагсаалт',
  rangeUnderflow: '{min} эсвэл түүнээс хойшхыг сонгоно уу.',
  rangeOverflow: '{max} эсвэл түүнээс өмнөхийг сонгоно уу.',
  unavailable: 'Энэ цагийг сонгох боломжгүй.',
  now: 'Одоо',
  apply: 'Хэрэглэх',
  cancel: 'Цуцлах',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Цаг сонгох',
  startTime: 'Эхлэх цаг',
  endTime: 'Дуусах цаг',
  apply: 'Хэрэглэх',
  cancel: 'Цуцлах',
  clear: 'Арилгах',
  now: 'Одоо',
  presets: 'Бэлэн сонголтууд',
  rangeUnderflow: '{min} эсвэл түүнээс хойшхыг сонгоно уу.',
  rangeOverflow: '{max} эсвэл түүнээс өмнөхийг сонгоно уу.',
  unavailable: 'Энэ цагийг сонгох боломжгүй.',
});
