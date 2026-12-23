// pt text of the @salmonui/calendars families (see ../pt.ts).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mês anterior',
  nextMonth: 'Próximo mês',
  previousYear: 'Ano anterior',
  nextYear: 'Próximo ano',
  previousDecade: 'Década anterior',
  nextDecade: 'Próxima década',
  today: 'Hoje',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Sem.',
  weekNumberHeader: 'Semana',
  weekNumberLabel: 'Semana {week}',
  rangeStartSelected: 'Data de início selecionada: {date}',
  rangeEndSelected: 'Data de término selecionada: {date}',
  selectedRange: { one: 'De {start} até {end}, {count} dia', many: 'De {start} até {end}, {count} de dias', other: 'De {start} até {end}, {count} dias' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ano',
  quarterLabel: 'trimestre',
  monthLabel: 'mês',
  weekLabel: 'semana',
  dayLabel: 'dia',
  hourLabel: 'hora',
  minuteLabel: 'minuto',
  secondLabel: 'segundo',
  dayPeriodLabel: 'AM/PM',
  empty: 'Em branco',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Escolher data',
  chooseDateTime: 'Escolher data e hora',
  clear: 'Limpar',
  close: 'Fechar',
  time: 'Horário',
  timeList: 'Horários',
  rangeUnderflow: 'Escolha uma data a partir de {min}.',
  rangeOverflow: 'Escolha uma data até {max}.',
  unavailable: 'Esta data não está disponível.',
  now: 'Agora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  presets: 'Predefinições',
  removeDate: 'Remover {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Escolher período',
  startDate: 'Data de início',
  endDate: 'Data de término',
  startTime: 'Hora de início',
  endTime: 'Hora de término',
  presets: 'Predefinições',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Limpar',
  selectedDays: { one: '{count} dia', many: '{count} de dias', other: '{count} dias' },
  noRange: 'Nenhum período selecionado',
  rangeUnderflow: 'Escolha uma data a partir de {min}.',
  rangeOverflow: 'Escolha uma data até {max}.',
  tooShort: { one: 'Selecione pelo menos {min} dia.', many: 'Selecione pelo menos {min} de dias.', other: 'Selecione pelo menos {min} dias.' },
  tooLong: { one: 'Selecione no máximo {max} dia.', many: 'Selecione no máximo {max} de dias.', other: 'Selecione no máximo {max} dias.' },
  reversed: 'A data de término é anterior à data de início.',
  unavailable: 'O período inclui uma data indisponível.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Escolher horário',
  clear: 'Limpar',
  timeList: 'Horários',
  rangeUnderflow: 'Horário mínimo permitido: {min}.',
  rangeOverflow: 'Horário máximo permitido: {max}.',
  unavailable: 'Este horário não está disponível.',
  now: 'Agora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Escolher horário',
  startTime: 'Hora de início',
  endTime: 'Hora de término',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Limpar',
  now: 'Agora',
  presets: 'Predefinições',
  rangeUnderflow: 'Horário mínimo permitido: {min}.',
  rangeOverflow: 'Horário máximo permitido: {max}.',
  unavailable: 'Este horário não está disponível.',
});
