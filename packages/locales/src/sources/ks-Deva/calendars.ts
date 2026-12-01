// Kashmiri (Devanagari script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'पतिम र्यथ',
  nextMonth: 'यिनवोल र्यथ',
  previousYear: 'पतिम वुहुर',
  nextYear: 'यिनवोल वुहुर',
  previousDecade: 'पतिम दहाई',
  nextDecade: 'यिनवोल दहाई',
  today: 'अज़',
  weekNumber: 'हफ़्तॖ',
  weekNumberHeader: 'हफ़्तॖ',
  weekNumberLabel: 'हफ़्तॖ {week}',
  rangeStartSelected: 'शुरूआती तारीख़: {date}',
  selectedRange: { one: '{start} प्यठ {end} ताम, {count} दॊह', other: '{start} प्यठ {end} ताम, {count} दॊह' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'वववव',
  monthPlaceholder: 'रर',
  dayPlaceholder: 'दद',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'वुहुर',
  monthLabel: 'र्यथ',
  dayLabel: 'दॊह',
  hourLabel: 'गंटॖ',
  minuteLabel: 'मिनट',
  secondLabel: 'सेकंड',
  dayPeriodLabel: 'AM/PM',
  empty: 'ख़ाली',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'तारीख़ च़ारुन',
  chooseDateTime: 'तारीख़ तॖ वख च़ारुन',
  clear: 'साफ़ करुन',
  close: 'बंद करुन',
  time: 'वख',
  timeList: 'वख',
  rangeUnderflow: '{min} या तमि पतॖ च़ॊरिव।',
  rangeOverflow: '{max} या तमि ब्रोंठ च़ॊरिव।',
  unavailable: 'यि तारीख़ छेनॖ दस्तियाब।',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'तारीख़न हुंद दौर च़ारुन',
  startDate: 'शुरूआती तारीख़',
  endDate: 'आख़िरी तारीख़',
  presets: 'तयार इख़्तियार',
  apply: 'लागू करुन',
  cancel: 'मनसूख़ करुन',
  clear: 'साफ़ करुन',
  selectedDays: { one: '{count} दॊह', other: '{count} दॊह' },
  noRange: 'कांह दौर छुनॖ मुंतख़ब',
  rangeUnderflow: '{min} या तमि पतॖ च़ॊरिव।',
  rangeOverflow: '{max} या तमि ब्रोंठ च़ॊरिव।',
  tooShort: { one: 'कम अज़ कम {min} दॊह च़ॊरिव।', other: 'कम अज़ कम {min} दॊह च़ॊरिव।' },
  tooLong: { one: 'ज़्यादॖ खॊतॖ ज़्यादॖ {max} दॊह च़ॊरिव।', other: 'ज़्यादॖ खॊतॖ ज़्यादॖ {max} दॊह च़ॊरिव।' },
  reversed: 'आख़िरी तारीख़ छे शुरूआती तारीख़ ब्रोंठ।',
  unavailable: 'यथ दौरस मंज़ छे अख ग़ैर दस्तियाब तारीख़।',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'वख च़ारुन',
  clear: 'साफ़ करुन',
  timeList: 'वख',
  rangeUnderflow: '{min} या तमि पतॖ च़ॊरिव।',
  rangeOverflow: '{max} या तमि ब्रोंठ च़ॊरिव।',
  unavailable: 'यि वख छुनॖ दस्तियाब।',
});
