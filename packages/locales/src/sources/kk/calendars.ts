// Kazakh (Cyrillic script) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Алдыңғы ай',
  nextMonth: 'Келесі ай',
  previousYear: 'Алдыңғы жыл',
  nextYear: 'Келесі жыл',
  previousDecade: 'Алдыңғы онжылдық',
  nextDecade: 'Келесі онжылдық',
  today: 'Бүгін',
  quarterLabel: '{quarter}-тоқсан',
  weekNumber: 'Ап.',
  weekNumberHeader: 'Апта',
  weekNumberLabel: '{week}-апта',
  rangeStartSelected: 'Басталу күні таңдалды: {date}',
  rangeEndSelected: 'Аяқталу күні таңдалды: {date}',
  selectedRange: '{start} – {end}, {count} күн',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'жжжж',
  quarterPlaceholder: '–',
  monthPlaceholder: 'аа',
  weekPlaceholder: '––',
  dayPlaceholder: 'кк',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'жыл',
  quarterLabel: 'ширек',
  monthLabel: 'ай',
  weekLabel: 'апта',
  dayLabel: 'күн',
  hourLabel: 'сағат',
  minuteLabel: 'минут',
  secondLabel: 'секунд',
  dayPeriodLabel: 'түске дейін/түстен кейін',
  empty: 'Бос',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Күнді таңдау',
  chooseDateTime: 'Күн мен уақытты таңдау',
  clear: 'Тазалау',
  close: 'Жабу',
  time: 'Уақыт',
  timeList: 'Уақыт тізімі',
  rangeUnderflow: '{min} немесе одан кейінгі мәнді таңдаңыз.',
  rangeOverflow: '{max} немесе одан бұрынғы мәнді таңдаңыз.',
  unavailable: 'Бұл күн қолжетімсіз.',
  now: 'Қазір',
  apply: 'Қолдану',
  cancel: 'Бас тарту',
  presets: 'Дайын ауқымдар',
  removeDate: 'Алып тастау: {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Күндер ауқымын таңдау',
  startDate: 'Басталу күні',
  endDate: 'Аяқталу күні',
  startTime: 'Басталу уақыты',
  endTime: 'Аяқталу уақыты',
  presets: 'Дайын ауқымдар',
  apply: 'Қолдану',
  cancel: 'Бас тарту',
  clear: 'Тазалау',
  selectedDays: '{count} күн',
  noRange: 'Ауқым таңдалмаған',
  rangeUnderflow: '{min} немесе одан кейінгі мәнді таңдаңыз.',
  rangeOverflow: '{max} немесе одан бұрынғы мәнді таңдаңыз.',
  tooShort: 'Кемінде {min} күн таңдаңыз.',
  tooLong: 'Ең көбі {max} күн таңдаңыз.',
  reversed: 'Аяқталу күні басталу күнінен бұрын тұр.',
  unavailable: 'Ауқымда қолжетімсіз күн бар.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Уақытты таңдау',
  clear: 'Тазалау',
  timeList: 'Уақыт тізімі',
  rangeUnderflow: '{min} немесе одан кейінгі мәнді таңдаңыз.',
  rangeOverflow: '{max} немесе одан бұрынғы мәнді таңдаңыз.',
  unavailable: 'Бұл уақыт қолжетімсіз.',
  now: 'Қазір',
  apply: 'Қолдану',
  cancel: 'Бас тарту',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Уақытты таңдау',
  startTime: 'Басталу уақыты',
  endTime: 'Аяқталу уақыты',
  apply: 'Қолдану',
  cancel: 'Бас тарту',
  clear: 'Тазалау',
  now: 'Қазір',
  presets: 'Дайын ауқымдар',
  rangeUnderflow: '{min} немесе одан кейінгі мәнді таңдаңыз.',
  rangeOverflow: '{max} немесе одан бұрынғы мәнді таңдаңыз.',
  unavailable: 'Бұл уақыт қолжетімсіз.',
});
