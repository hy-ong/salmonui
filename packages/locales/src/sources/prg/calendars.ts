// Old Prussian (revived) text of the @salmonui/calendars families.
// Plural forms: `one` (1, 21, 31...) takes the singular, `zero` (0, 10-20,
// 30...) and `other` take the plural.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Pirsdaums mīnss',
  nextMonth: 'Tālis mīnss',
  previousYear: 'Pirsdauman mettan',
  nextYear: 'Tālin mettan',
  previousDecade: 'Pirsdaums dessimtmettis',
  nextDecade: 'Tālis dessimtmettis',
  today: 'Šandēinan',
  weekNumber: 'Saw.',
  weekNumberHeader: 'Sawaīti',
  weekNumberLabel: 'Sawaīti {week}',
  rangeStartSelected: '{date}: isrīnkta pirmā dāta',
  selectedRange: { zero: '{start} – {end}, {count} deinas', one: '{start} – {end}, {count} deinā', other: '{start} – {end}, {count} deinas' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'mett',
  monthPlaceholder: 'mī',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'mettan',
  monthLabel: 'mīnss',
  dayLabel: 'deinā',
  hourLabel: 'stūndi',
  minuteLabel: 'minūti',
  secondLabel: 'sekūndi',
  dayPeriodLabel: 'AM/PM',
  empty: 'Tūsts',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Isrīnkt dātan',
  chooseDateTime: 'Isrīnkt dātan bhe kērdan',
  clear: 'Isskīstint',
  close: 'Uzwērt',
  time: 'Kērdan',
  timeList: 'Kērdai',
  rangeUnderflow: 'Isrīnkaiti {min} anga panzdau.',
  rangeOverflow: 'Isrīnkaiti {max} anga pirsdau.',
  unavailable: 'Stāi dāta ni ast pagaūtinā.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Isrīnkt dātan ēntrewingi',
  startDate: 'Pirmā dāta',
  endDate: 'Panzdaumā dāta',
  presets: 'Pirsdau teikūtai ēntrewingei',
  apply: 'Prilaikīt',
  cancel: 'Etwerpt',
  clear: 'Isskīstint',
  selectedDays: { zero: '{count} deinas', one: '{count} deinā', other: '{count} deinas' },
  noRange: 'Niainā ēntrewingi ni ast isrīnkta',
  rangeUnderflow: 'Isrīnkaiti {min} anga panzdau.',
  rangeOverflow: 'Isrīnkaiti {max} anga pirsdau.',
  tooShort: { zero: 'Isrīnkaiti ni massais kāigi {min} deinas.', one: 'Isrīnkaiti ni massais kāigi {min} deinan.', other: 'Isrīnkaiti ni massais kāigi {min} deinas.' },
  tooLong: { zero: 'Isrīnkaiti ni daūgis kāigi {max} deinas.', one: 'Isrīnkaiti ni daūgis kāigi {max} deinan.', other: 'Isrīnkaiti ni daūgis kāigi {max} deinas.' },
  reversed: 'Panzdaumā dāta ast pirsdau pirmasmu dātai.',
  unavailable: 'Ēntrewingi turri dātan, kawīda ni ast pagaūtinā.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Isrīnkt kērdan',
  clear: 'Isskīstint',
  timeList: 'Kērdai',
  rangeUnderflow: 'Isrīnkaiti {min} anga panzdau.',
  rangeOverflow: 'Isrīnkaiti {max} anga pirsdau.',
  unavailable: 'Stas kērdan ni ast pagaūtinan.',
});
