// Luxembourgish (Lëtzebuergesch) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Viregte Mount',
  nextMonth: 'Nächste Mount',
  previousYear: 'Viregt Joer',
  nextYear: 'Nächst Joer',
  previousDecade: 'Viregt Joerzéngt',
  nextDecade: 'Nächst Joerzéngt',
  today: 'Haut',
  weekNumber: 'W.',
  weekNumberHeader: 'Woch',
  weekNumberLabel: 'Woch {week}',
  rangeStartSelected: 'Ufanksdatum ausgewielt: {date}',
  selectedRange: { one: '{start} bis {end}, {count} Dag', other: '{start} bis {end}, {count} Deeg' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'jjjj',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'moies',
  yearLabel: 'Joer',
  monthLabel: 'Mount',
  dayLabel: 'Dag',
  hourLabel: 'Stonn',
  minuteLabel: 'Minutt',
  secondLabel: 'Sekonn',
  dayPeriodLabel: 'moies/nomëttes',
  empty: 'Eidel',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum auswielen',
  chooseDateTime: 'Datum an Zäit auswielen',
  clear: 'Läschen',
  close: 'Zoumaachen',
  time: 'Zäit',
  timeList: 'Zäiten',
  rangeUnderflow: 'Wielt {min} oder méi spéit.',
  rangeOverflow: 'Wielt {max} oder méi fréi.',
  unavailable: 'Dësen Datum ass net disponibel.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Datumsberäich auswielen',
  startDate: 'Ufanksdatum',
  endDate: 'Schlussdatum',
  presets: 'Virastellungen',
  apply: 'Uwenden',
  cancel: 'Ofbriechen',
  clear: 'Läschen',
  selectedDays: { one: '{count} Dag', other: '{count} Deeg' },
  noRange: 'Kee Beräich ausgewielt',
  rangeUnderflow: 'Wielt {min} oder méi spéit.',
  rangeOverflow: 'Wielt {max} oder méi fréi.',
  tooShort: { one: 'Wielt mindestens {min} Dag.', other: 'Wielt mindestens {min} Deeg.' },
  tooLong: { one: 'Wielt héchstens {max} Dag.', other: 'Wielt héchstens {max} Deeg.' },
  reversed: 'D’Schlussdatum ass virum Ufanksdatum.',
  unavailable: 'De Beräich enthält en Datum, deen net disponibel ass.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Zäit auswielen',
  clear: 'Läschen',
  timeList: 'Zäiten',
  rangeUnderflow: 'Wielt {min} oder méi spéit.',
  rangeOverflow: 'Wielt {max} oder méi fréi.',
  unavailable: 'Dës Zäit ass net disponibel.',
});
