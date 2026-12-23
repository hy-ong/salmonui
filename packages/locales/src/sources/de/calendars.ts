// de text of the @salmonui/calendars families (see ../de.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Vorheriger Monat',
  nextMonth: 'Nächster Monat',
  previousYear: 'Vorheriges Jahr',
  nextYear: 'Nächstes Jahr',
  previousDecade: 'Vorheriges Jahrzehnt',
  nextDecade: 'Nächstes Jahrzehnt',
  today: 'Heute',
  quarterLabel: 'Q{quarter}',
  weekNumber: 'KW',
  weekNumberHeader: 'Kalenderwoche',
  weekNumberLabel: 'Kalenderwoche {week}',
  rangeStartSelected: 'Startdatum ausgewählt: {date}',
  rangeEndSelected: 'Enddatum ausgewählt: {date}',
  selectedRange: { one: '{start} bis {end}, {count} Tag', other: '{start} bis {end}, {count} Tage' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'JJJJ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'MM',
  weekPlaceholder: '––',
  dayPlaceholder: 'TT',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'Jahr',
  quarterLabel: 'Quartal',
  monthLabel: 'Monat',
  weekLabel: 'Woche',
  dayLabel: 'Tag',
  hourLabel: 'Stunde',
  minuteLabel: 'Minute',
  secondLabel: 'Sekunde',
  dayPeriodLabel: 'AM/PM',
  empty: 'Leer',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Datum auswählen',
  chooseDateTime: 'Datum und Uhrzeit auswählen',
  clear: 'Leeren',
  close: 'Schließen',
  time: 'Uhrzeit',
  timeList: 'Uhrzeiten',
  rangeUnderflow: 'Frühestes zulässiges Datum: {min}.',
  rangeOverflow: 'Spätestes zulässiges Datum: {max}.',
  unavailable: 'Dieses Datum ist nicht verfügbar.',
  now: 'Jetzt',
  apply: 'Anwenden',
  cancel: 'Abbrechen',
  presets: 'Schnellauswahl',
  removeDate: '{date} entfernen',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Zeitraum auswählen',
  startDate: 'Startdatum',
  endDate: 'Enddatum',
  startTime: 'Startzeit',
  endTime: 'Endzeit',
  presets: 'Schnellauswahl',
  apply: 'Anwenden',
  cancel: 'Abbrechen',
  clear: 'Leeren',
  selectedDays: { one: '{count} Tag', other: '{count} Tage' },
  noRange: 'Kein Zeitraum ausgewählt',
  rangeUnderflow: 'Frühestes zulässiges Datum: {min}.',
  rangeOverflow: 'Spätestes zulässiges Datum: {max}.',
  tooShort: { one: 'Wählen Sie mindestens {min} Tag aus.', other: 'Wählen Sie mindestens {min} Tage aus.' },
  tooLong: { one: 'Wählen Sie höchstens {max} Tag aus.', other: 'Wählen Sie höchstens {max} Tage aus.' },
  reversed: 'Das Enddatum liegt vor dem Startdatum.',
  unavailable: 'Der Zeitraum enthält ein nicht verfügbares Datum.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Uhrzeit auswählen',
  clear: 'Leeren',
  timeList: 'Uhrzeiten',
  rangeUnderflow: 'Früheste zulässige Uhrzeit: {min}.',
  rangeOverflow: 'Späteste zulässige Uhrzeit: {max}.',
  unavailable: 'Diese Uhrzeit ist nicht verfügbar.',
  now: 'Jetzt',
  apply: 'Anwenden',
  cancel: 'Abbrechen',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Uhrzeit auswählen',
  startTime: 'Startzeit',
  endTime: 'Endzeit',
  apply: 'Anwenden',
  cancel: 'Abbrechen',
  clear: 'Leeren',
  now: 'Jetzt',
  presets: 'Schnellauswahl',
  rangeUnderflow: 'Früheste zulässige Uhrzeit: {min}.',
  rangeOverflow: 'Späteste zulässige Uhrzeit: {max}.',
  unavailable: 'Diese Uhrzeit ist nicht verfügbar.',
});
