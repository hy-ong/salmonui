// European Portuguese text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Mês anterior',
  nextMonth: 'Mês seguinte',
  previousYear: 'Ano anterior',
  nextYear: 'Ano seguinte',
  previousDecade: 'Década anterior',
  nextDecade: 'Década seguinte',
  today: 'Hoje',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Sem.',
  weekNumberHeader: 'Semana',
  weekNumberLabel: 'Semana {week}',
  rangeStartSelected: 'Data de início selecionada: {date}',
  rangeEndSelected: 'Data de fim selecionada: {date}',
  selectedRange: {
    one: 'De {start} a {end}, {count} dia',
    many: 'De {start} a {end}, {count} de dias',
    other: 'De {start} a {end}, {count} dias',
  },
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
  empty: 'Vazio',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Escolher data',
  chooseDateTime: 'Escolher data e hora',
  clear: 'Limpar',
  close: 'Fechar',
  time: 'Hora',
  timeList: 'Horas',
  rangeUnderflow: 'Escolha {min} ou posterior.',
  rangeOverflow: 'Escolha {max} ou anterior.',
  unavailable: 'Esta data não está disponível.',
  now: 'Agora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  presets: 'Predefinições',
  removeDate: 'Remover {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Escolher intervalo de datas',
  startDate: 'Data de início',
  endDate: 'Data de fim',
  startTime: 'Hora de início',
  endTime: 'Hora de fim',
  presets: 'Predefinições',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Limpar',
  selectedDays: { one: '{count} dia', many: '{count} de dias', other: '{count} dias' },
  noRange: 'Nenhum intervalo selecionado',
  rangeUnderflow: 'Escolha {min} ou posterior.',
  rangeOverflow: 'Escolha {max} ou anterior.',
  tooShort: { one: 'Escolha, no mínimo, {min} dia.', many: 'Escolha, no mínimo, {min} de dias.', other: 'Escolha, no mínimo, {min} dias.' },
  tooLong: { one: 'Escolha, no máximo, {max} dia.', many: 'Escolha, no máximo, {max} de dias.', other: 'Escolha, no máximo, {max} dias.' },
  reversed: 'A data de fim é anterior à data de início.',
  unavailable: 'O intervalo inclui uma data indisponível.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Escolher hora',
  clear: 'Limpar',
  timeList: 'Horas',
  rangeUnderflow: 'Escolha {min} ou mais tarde.',
  rangeOverflow: 'Escolha {max} ou mais cedo.',
  unavailable: 'Esta hora não está disponível.',
  now: 'Agora',
  apply: 'Aplicar',
  cancel: 'Cancelar',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Escolher hora',
  startTime: 'Hora de início',
  endTime: 'Hora de fim',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  clear: 'Limpar',
  now: 'Agora',
  presets: 'Predefinições',
  rangeUnderflow: 'Escolha {min} ou mais tarde.',
  rangeOverflow: 'Escolha {max} ou mais cedo.',
  unavailable: 'Esta hora não está disponível.',
});
