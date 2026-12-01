// Kölsch (Colognian, Akademie för uns kölsche Sproch spelling) text of the
// @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Vörrije Mond',
  nextMonth: 'Nächste Mond',
  previousYear: 'Vörrije Johr',
  nextYear: 'Nächste Johr',
  previousDecade: 'Vörrije zehn Johre',
  nextDecade: 'Nächste zehn Johre',
  today: 'Hück',
  weekNumber: 'Wo',
  weekNumberHeader: 'Woch',
  weekNumberLabel: 'Woch {week}',
  rangeStartSelected: 'Aanfangsdatum: {date}',
  selectedRange: { zero: '{start} bes {end}, {count} Däg', one: '{start} bes {end}, {count} Dag', other: '{start} bes {end}, {count} Däg' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'JJJJ',
  monthPlaceholder: 'MM',
  dayPlaceholder: 'DD',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'vörm.',
  yearLabel: 'Johr',
  monthLabel: 'Mond',
  dayLabel: 'Dag',
  hourLabel: 'Stund',
  minuteLabel: 'Minutt',
  secondLabel: 'Sekund',
  dayPeriodLabel: 'vörm./nohm.',
  empty: 'Leddich',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum uswähle',
  chooseDateTime: 'Datum un Zick uswähle',
  clear: 'Leddich maache',
  close: 'Zomaache',
  time: 'Zick',
  timeList: 'Uhrzigge',
  rangeUnderflow: 'Bitte {min} oder späder uswähle.',
  rangeOverflow: 'Bitte {max} oder fröher uswähle.',
  unavailable: 'Dat Datum es nit ze han.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Zickraum uswähle',
  startDate: 'Aanfangsdatum',
  endDate: 'Engkdatum',
  presets: 'Vörjaben',
  apply: 'Üvvernemme',
  cancel: 'Avbreche',
  clear: 'Leddich maache',
  selectedDays: { zero: '{count} Däg', one: '{count} Dag', other: '{count} Däg' },
  noRange: 'Keine Zickraum usjewählt',
  rangeUnderflow: 'Bitte {min} oder späder uswähle.',
  rangeOverflow: 'Bitte {max} oder fröher uswähle.',
  tooShort: { zero: 'Bitte winnichstens {min} Däg uswähle.', one: 'Bitte winnichstens {min} Dag uswähle.', other: 'Bitte winnichstens {min} Däg uswähle.' },
  tooLong: { zero: 'Bitte hüchstens {max} Däg uswähle.', one: 'Bitte hüchstens {max} Dag uswähle.', other: 'Bitte hüchstens {max} Däg uswähle.' },
  reversed: 'Et Engkdatum litt vör dem Aanfangsdatum.',
  unavailable: 'En dem Zickraum es e Datum, dat nit ze han es.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Uhrzick uswähle',
  clear: 'Leddich maache',
  timeList: 'Uhrzigge',
  rangeUnderflow: 'Bitte {min} oder späder uswähle.',
  rangeOverflow: 'Bitte {max} oder fröher uswähle.',
  unavailable: 'De Uhrzick es nit ze han.',
});
