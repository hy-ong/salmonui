// Romanian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Luna anterioară',
  nextMonth: 'Luna următoare',
  previousYear: 'Anul anterior',
  nextYear: 'Anul următor',
  previousDecade: 'Deceniul anterior',
  nextDecade: 'Deceniul următor',
  today: 'Astăzi',
  quarterLabel: 'T{quarter}',
  weekNumber: 'Săpt.',
  weekNumberHeader: 'Săptămâna',
  weekNumberLabel: 'Săptămâna {week}',
  rangeStartSelected: 'Data de început selectată: {date}',
  rangeEndSelected: 'Data de sfârșit selectată: {date}',
  selectedRange: {
    one: 'De la {start} până la {end}, {count} zi',
    few: 'De la {start} până la {end}, {count} zile',
    other: 'De la {start} până la {end}, {count} de zile',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'aaaa',
  quarterPlaceholder: '–',
  monthPlaceholder: 'll',
  weekPlaceholder: '––',
  dayPlaceholder: 'zz',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'a.m.',
  yearLabel: 'an',
  quarterLabel: 'trimestru',
  monthLabel: 'lună',
  weekLabel: 'săptămână',
  dayLabel: 'zi',
  hourLabel: 'oră',
  minuteLabel: 'minut',
  secondLabel: 'secundă',
  dayPeriodLabel: 'a.m./p.m.',
  empty: 'Necompletat',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Alege data',
  chooseDateTime: 'Alege data și ora',
  clear: 'Golește',
  close: 'Închide',
  time: 'Oră',
  timeList: 'Ore',
  rangeUnderflow: 'Alegeți {min} sau o dată ulterioară.',
  rangeOverflow: 'Alegeți {max} sau o dată anterioară.',
  unavailable: 'Această dată nu este disponibilă.',
  now: 'Acum',
  apply: 'Aplică',
  cancel: 'Anulează',
  presets: 'Intervale predefinite',
  removeDate: 'Elimină {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Alege intervalul de date',
  startDate: 'Data de început',
  endDate: 'Data de sfârșit',
  startTime: 'Ora de început',
  endTime: 'Ora de sfârșit',
  presets: 'Intervale predefinite',
  apply: 'Aplică',
  cancel: 'Anulează',
  clear: 'Golește',
  selectedDays: { one: '{count} zi', few: '{count} zile', other: '{count} de zile' },
  noRange: 'Niciun interval selectat',
  rangeUnderflow: 'Alegeți {min} sau o dată ulterioară.',
  rangeOverflow: 'Alegeți {max} sau o dată anterioară.',
  tooShort: { one: 'Alegeți cel puțin {min} zi.', few: 'Alegeți cel puțin {min} zile.', other: 'Alegeți cel puțin {min} de zile.' },
  tooLong: { one: 'Alegeți cel mult {max} zi.', few: 'Alegeți cel mult {max} zile.', other: 'Alegeți cel mult {max} de zile.' },
  reversed: 'Data de sfârșit este înaintea datei de început.',
  unavailable: 'Intervalul include o dată indisponibilă.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Alege ora',
  clear: 'Golește',
  timeList: 'Ore',
  rangeUnderflow: 'Alegeți {min} sau o oră ulterioară.',
  rangeOverflow: 'Alegeți {max} sau o oră anterioară.',
  unavailable: 'Această oră nu este disponibilă.',
  now: 'Acum',
  apply: 'Aplică',
  cancel: 'Anulează',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Alege ora',
  startTime: 'Ora de început',
  endTime: 'Ora de sfârșit',
  apply: 'Aplică',
  cancel: 'Anulează',
  clear: 'Golește',
  now: 'Acum',
  presets: 'Intervale predefinite',
  rangeUnderflow: 'Alegeți {min} sau o oră ulterioară.',
  rangeOverflow: 'Alegeți {max} sau o oră anterioară.',
  unavailable: 'Această oră nu este disponibilă.',
});
