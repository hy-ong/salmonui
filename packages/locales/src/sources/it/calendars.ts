// it text of the @salmonui/calendars families (see ../it.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mese precedente',
  nextMonth: 'Mese successivo',
  previousYear: 'Anno precedente',
  nextYear: 'Anno successivo',
  previousDecade: 'Decennio precedente',
  nextDecade: 'Decennio successivo',
  today: 'Oggi',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Sett.',
  weekNumberHeader: 'Settimana',
  weekNumberLabel: 'Settimana {week}',
  rangeStartSelected: 'Data di inizio selezionata: {date}',
  rangeEndSelected: 'Data di fine selezionata: {date}',
  selectedRange: {
    one: 'Inizio: {start}, fine: {end}, {count} giorno',
    many: 'Inizio: {start}, fine: {end}, {count} di giorni',
    other: 'Inizio: {start}, fine: {end}, {count} giorni',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'gg',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'anno',
  quarterLabel: 'trimestre',
  monthLabel: 'mese',
  weekLabel: 'settimana',
  dayLabel: 'giorno',
  hourLabel: 'ora',
  minuteLabel: 'minuto',
  secondLabel: 'secondo',
  dayPeriodLabel: 'AM/PM',
  empty: 'Vuoto',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Scegli data',
  chooseDateTime: 'Scegli data e ora',
  clear: 'Cancella',
  close: 'Chiudi',
  time: 'Ora',
  timeList: 'Orari',
  rangeUnderflow: 'Prima data consentita: {min}.',
  rangeOverflow: 'Ultima data consentita: {max}.',
  unavailable: 'Questa data non è disponibile.',
  now: 'Adesso',
  apply: 'Applica',
  cancel: 'Annulla',
  presets: 'Intervalli predefiniti',
  removeDate: 'Rimuovi {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Scegli intervallo di date',
  startDate: 'Data di inizio',
  endDate: 'Data di fine',
  startTime: 'Ora di inizio',
  endTime: 'Ora di fine',
  presets: 'Intervalli predefiniti',
  apply: 'Applica',
  cancel: 'Annulla',
  clear: 'Cancella',
  selectedDays: { one: '{count} giorno', many: '{count} di giorni', other: '{count} giorni' },
  noRange: 'Nessun intervallo selezionato',
  rangeUnderflow: 'Prima data consentita: {min}.',
  rangeOverflow: 'Ultima data consentita: {max}.',
  tooShort: { one: 'Seleziona almeno {min} giorno.', many: 'Seleziona almeno {min} di giorni.', other: 'Seleziona almeno {min} giorni.' },
  tooLong: { one: 'Seleziona al massimo {max} giorno.', many: 'Seleziona al massimo {max} di giorni.', other: 'Seleziona al massimo {max} giorni.' },
  reversed: 'La data di fine precede la data di inizio.',
  unavailable: 'L’intervallo include una data non disponibile.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Scegli ora',
  clear: 'Cancella',
  timeList: 'Orari',
  rangeUnderflow: 'Primo orario consentito: {min}.',
  rangeOverflow: 'Ultimo orario consentito: {max}.',
  unavailable: 'Questo orario non è disponibile.',
  now: 'Adesso',
  apply: 'Applica',
  cancel: 'Annulla',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Scegli ora',
  startTime: 'Ora di inizio',
  endTime: 'Ora di fine',
  apply: 'Applica',
  cancel: 'Annulla',
  clear: 'Cancella',
  now: 'Adesso',
  presets: 'Intervalli predefiniti',
  rangeUnderflow: 'Primo orario consentito: {min}.',
  rangeOverflow: 'Ultimo orario consentito: {max}.',
  unavailable: 'Questo orario non è disponibile.',
});
