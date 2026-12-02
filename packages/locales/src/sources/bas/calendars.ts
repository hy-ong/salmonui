// Basaa (Ɓàsàa) text of the @salmonui/calendars families.
// Date words (ŋwìi, soŋ, sɔndɛ̂, kɛl, ŋgɛŋ, ŋget, hìŋgeŋget, lɛ̀n) follow CLDR.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Soŋ i ntagbɛ',
  nextMonth: 'Soŋ i nlɔ',
  previousYear: 'Ŋwìi u ntagbɛ',
  nextYear: 'Ŋwìi u nlɔ',
  previousDecade: 'Ŋwìi jôm i ntagbɛ',
  nextDecade: 'Ŋwìi jôm i nlɔ',
  today: 'Lɛ̀n',
  weekNumber: 'Sɔn.',
  weekNumberHeader: 'Sɔndɛ̂',
  weekNumberLabel: 'Sɔndɛ̂ {week}',
  rangeStartSelected: 'Kɛl i bibɔdlɛ: {date}',
  selectedRange: '{start} – {end}, kɛl: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ŋŋŋŋ',
  monthPlaceholder: 'ss',
  dayPlaceholder: 'kk',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'I bikɛ̂glà',
  yearLabel: 'ŋwìi',
  monthLabel: 'soŋ',
  dayLabel: 'kɛl',
  hourLabel: 'ŋgɛŋ',
  minuteLabel: 'ŋget',
  secondLabel: 'hìŋgeŋget',
  dayPeriodLabel: 'njǎmùha',
  empty: 'Tɔ jam',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Pɔhɔl kɛl',
  chooseDateTime: 'Pɔhɔl kɛl ni ŋgɛŋ',
  clear: 'Pubus',
  close: 'Yip',
  time: 'Ŋgɛŋ',
  timeList: 'Maŋgɛŋ',
  rangeUnderflow: 'Pɔhɔl {min} tɔlɛ kɛl i mbus.',
  rangeOverflow: 'Pɔhɔl {max} tɔlɛ kɛl i bisu.',
  unavailable: 'Kɛl ini i ta bē.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Pɔhɔl dikɛl',
  startDate: 'Kɛl i bibɔdlɛ',
  endDate: 'Kɛl i lisuk',
  presets: 'Mapɔhɔl ma mbɔŋ',
  apply: 'Gwelel',
  cancel: 'Ŋwas',
  clear: 'Pubus',
  selectedDays: 'Kɛl: {count}',
  noRange: 'Tɔ kɛl i mpɔhlana',
  rangeUnderflow: 'Pɔhɔl {min} tɔlɛ kɛl i mbus.',
  rangeOverflow: 'Pɔhɔl {max} tɔlɛ kɛl i bisu.',
  tooShort: 'Pɔhɔl dikɛl {min} tɔlɛ ŋgandak.',
  tooLong: 'Pɔhɔl dikɛl {max} tɔlɛ ndèk.',
  reversed: 'Kɛl i lisuk i yé bisu bi kɛl i bibɔdlɛ.',
  unavailable: 'Kɛl yada i i ta bē i ŋkɛ̀ ini.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Pɔhɔl ŋgɛŋ',
  clear: 'Pubus',
  timeList: 'Maŋgɛŋ',
  rangeUnderflow: 'Pɔhɔl {min} tɔlɛ ŋgɛŋ i mbus.',
  rangeOverflow: 'Pɔhɔl {max} tɔlɛ ŋgɛŋ i bisu.',
  unavailable: 'Ŋgɛŋ ini i ta bē.',
});
