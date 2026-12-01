// Interlingua text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mense precedente',
  nextMonth: 'Mense sequente',
  previousYear: 'Anno precedente',
  nextYear: 'Anno sequente',
  previousDecade: 'Decennio precedente',
  nextDecade: 'Decennio sequente',
  today: 'Hodie',
  weekNumber: 'Sept.',
  weekNumberHeader: 'Septimana',
  weekNumberLabel: 'Septimana {week}',
  rangeStartSelected: 'Data de initio seligite: {date}',
  selectedRange: { one: '{start} – {end}, {count} die', other: '{start} – {end}, {count} dies' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'anno',
  monthLabel: 'mense',
  dayLabel: 'die',
  hourLabel: 'hora',
  minuteLabel: 'minuta',
  secondLabel: 'secunda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vacue',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Seliger data',
  chooseDateTime: 'Seliger data e hora',
  clear: 'Vacuar',
  close: 'Clauder',
  time: 'Hora',
  timeList: 'Horas',
  rangeUnderflow: 'Selige {min} o plus tarde.',
  rangeOverflow: 'Selige {max} o plus tosto.',
  unavailable: 'Iste data non es disponibile.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Seliger intervallo de datas',
  startDate: 'Data de initio',
  endDate: 'Data de fin',
  presets: 'Predefinitiones',
  apply: 'Applicar',
  cancel: 'Cancellar',
  clear: 'Vacuar',
  selectedDays: { one: '{count} die', other: '{count} dies' },
  noRange: 'Nulle intervallo seligite',
  rangeUnderflow: 'Selige {min} o plus tarde.',
  rangeOverflow: 'Selige {max} o plus tosto.',
  tooShort: { one: 'Selige al minus {min} die.', other: 'Selige al minus {min} dies.' },
  tooLong: { one: 'Selige al maximo {max} die.', other: 'Selige al maximo {max} dies.' },
  reversed: 'Le data de fin es ante le data de initio.',
  unavailable: 'Le intervallo include un data non disponibile.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Seliger hora',
  clear: 'Vacuar',
  timeList: 'Horas',
  rangeUnderflow: 'Selige {min} o plus tarde.',
  rangeOverflow: 'Selige {max} o plus tosto.',
  unavailable: 'Iste hora non es disponibile.',
});
