// Kaingang text of the @salmonui/calendars families. Day, month, year and
// week words follow CLDR (kurã, kysã, prỹg, simỹnỹ, uri).
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Kysã tĩ mũn kã',
  nextMonth: 'Kysã ũn kã',
  previousYear: 'Prỹg tĩ mũnh kã',
  nextYear: 'Prỹg ũ kã',
  previousDecade: 'Prỹg pénkar mré pénkar tĩ mũnh kã',
  nextDecade: 'Prỹg pénkar mré pénkar ũ kã',
  today: 'Uri',
  weekNumber: 'Sim.',
  weekNumberHeader: 'Simỹnỹ',
  weekNumberLabel: 'Simỹnỹ {week}',
  rangeStartSelected: 'Kurã pir: {date}',
  selectedRange: '{start} – {end}, kurã {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'prỹg',
  monthPlaceholder: 'kysã',
  dayPlaceholder: 'kurã',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'prỹg',
  monthLabel: 'kysã',
  dayLabel: 'kurã',
  hourLabel: 'óra',
  minuteLabel: 'mĩnũtu',
  secondLabel: 'segũno',
  dayPeriodLabel: 'AM/PM',
  empty: 'Nén tũ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Kurã escolher',
  chooseDateTime: 'Kurã kar óra escolher',
  clear: 'Limpar',
  close: 'Fechar',
  time: 'Óra',
  timeList: 'Óra ag',
  rangeUnderflow: '{min} ketũmỹr kar kỹ ũ escolher.',
  rangeOverflow: '{max} ketũmỹr si ser ũ escolher.',
  unavailable: 'Kurã tag há tũ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Kurã ag escolher',
  startDate: 'Kurã pir',
  endDate: 'Kurã tũg',
  presets: 'Opção ag',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Limpar',
  selectedDays: 'Kurã {count}',
  noRange: 'Kurã tũ',
  rangeUnderflow: '{min} ketũmỹr kar kỹ ũ escolher.',
  rangeOverflow: '{max} ketũmỹr si ser ũ escolher.',
  tooShort: 'Kurã {min} ketũmỹr mág escolher.',
  tooLong: 'Kurã {max} kri tũ escolher.',
  reversed: 'Kurã tũg vỹ kurã pir si ser nĩ.',
  unavailable: 'Kurã ũ há tũ ag ki nĩ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Óra escolher',
  clear: 'Limpar',
  timeList: 'Óra ag',
  rangeUnderflow: '{min} ketũmỹr kar kỹ ũ escolher.',
  rangeOverflow: '{max} ketũmỹr si ser ũ escolher.',
  unavailable: 'Óra tag há tũ.',
});
