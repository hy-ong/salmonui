// Azerbaijani (Cyrillic script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Әввәлки ај',
  nextMonth: 'Нөвбәти ај',
  previousYear: 'Әввәлки ил',
  nextYear: 'Нөвбәти ил',
  previousDecade: 'Әввәлки ониллик',
  nextDecade: 'Нөвбәти ониллик',
  today: 'Бу ҝүн',
  weekNumber: 'Һфт',
  weekNumberHeader: 'Һәфтә',
  weekNumberLabel: 'Һәфтә {week}',
  rangeStartSelected: 'Башланғыҹ тарихи сечилди: {date}',
  selectedRange: '{start} – {end}, {count} ҝүн',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ииии',
  monthPlaceholder: 'аа',
  dayPlaceholder: 'ҝҝ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'АМ',
  yearLabel: 'ил',
  monthLabel: 'ај',
  dayLabel: 'ҝүн',
  hourLabel: 'саат',
  minuteLabel: 'дәгигә',
  secondLabel: 'санијә',
  dayPeriodLabel: 'АМ/ПМ',
  empty: 'Бош',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Тарих сеч',
  chooseDateTime: 'Тарих вә вахт сеч',
  clear: 'Тәмизлә',
  close: 'Бағла',
  time: 'Вахт',
  timeList: 'Вахтлар',
  rangeUnderflow: '{min} вә ја даһа сонрасыны сечин.',
  rangeOverflow: '{max} вә ја даһа әввәлини сечин.',
  unavailable: 'Бу тарихи сечмәк мүмкүн дејил.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Тарих аралығы сеч',
  startDate: 'Башланғыҹ тарихи',
  endDate: 'Битмә тарихи',
  presets: 'Һазыр аралыглар',
  apply: 'Тәтбиг ет',
  cancel: 'Ләғв ет',
  clear: 'Тәмизлә',
  selectedDays: '{count} ҝүн',
  noRange: 'Аралыг сечилмәјиб',
  rangeUnderflow: '{min} вә ја даһа сонрасыны сечин.',
  rangeOverflow: '{max} вә ја даһа әввәлини сечин.',
  tooShort: 'Ән азы {min} ҝүн сечин.',
  tooLong: 'Ән чоху {max} ҝүн сечин.',
  reversed: 'Битмә тарихи башланғыҹ тарихиндән әввәлдир.',
  unavailable: 'Аралыгда сечилмәси мүмкүн олмајан тарих вар.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Вахт сеч',
  clear: 'Тәмизлә',
  timeList: 'Вахтлар',
  rangeUnderflow: '{min} вә ја даһа сонрасыны сечин.',
  rangeOverflow: '{max} вә ја даһа әввәлини сечин.',
  unavailable: 'Бу вахты сечмәк мүмкүн дејил.',
});
