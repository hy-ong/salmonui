// Latvian text of the @salmonui/calendars families.
// `zero` covers 0, 10 to 20, 30, ... and `one` covers 1, 21, 31, ...

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Iepriekšējais mēnesis',
  nextMonth: 'Nākamais mēnesis',
  previousYear: 'Iepriekšējais gads',
  nextYear: 'Nākamais gads',
  previousDecade: 'Iepriekšējā desmitgade',
  nextDecade: 'Nākamā desmitgade',
  today: 'Šodien',
  quarterLabel: '{quarter}. cet.',
  weekNumber: 'Ned.',
  weekNumberHeader: 'Nedēļa',
  weekNumberLabel: '{week}. nedēļa',
  rangeStartSelected: 'Atlasītais sākuma datums: {date}',
  rangeEndSelected: 'Atlasītais beigu datums: {date}',
  selectedRange: {
    zero: '{start} – {end}, {count} dienu',
    one: '{start} – {end}, {count} diena',
    other: '{start} – {end}, {count} dienas',
  },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'gggg',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'priekšp.',
  yearLabel: 'gads',
  quarterLabel: 'ceturksnis',
  monthLabel: 'mēnesis',
  weekLabel: 'nedēļa',
  dayLabel: 'diena',
  hourLabel: 'stunda',
  minuteLabel: 'minūte',
  secondLabel: 'sekunde',
  dayPeriodLabel: 'priekšpusdienā/pēcpusdienā',
  empty: 'Nav aizpildīts',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Izvēlēties datumu',
  chooseDateTime: 'Izvēlēties datumu un laiku',
  clear: 'Notīrīt',
  close: 'Aizvērt',
  time: 'Laiks',
  timeList: 'Laiki',
  rangeUnderflow: 'Agrākā atļautā vērtība: {min}.',
  rangeOverflow: 'Vēlākā atļautā vērtība: {max}.',
  unavailable: 'Šis datums nav pieejams.',
  now: 'Tagad',
  apply: 'Lietot',
  cancel: 'Atcelt',
  presets: 'Sagatavotie diapazoni',
  removeDate: 'Noņemt: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Izvēlēties datumu diapazonu',
  startDate: 'Sākuma datums',
  endDate: 'Beigu datums',
  startTime: 'Sākuma laiks',
  endTime: 'Beigu laiks',
  presets: 'Sagatavotie diapazoni',
  apply: 'Lietot',
  cancel: 'Atcelt',
  clear: 'Notīrīt',
  selectedDays: { zero: '{count} dienu', one: '{count} diena', other: '{count} dienas' },
  noRange: 'Diapazons nav atlasīts',
  rangeUnderflow: 'Agrākā atļautā vērtība: {min}.',
  rangeOverflow: 'Vēlākā atļautā vērtība: {max}.',
  tooShort: {
    zero: 'Izvēlieties vismaz {min} dienas.',
    one: 'Izvēlieties vismaz {min} dienu.',
    other: 'Izvēlieties vismaz {min} dienas.',
  },
  tooLong: {
    zero: 'Izvēlieties ne vairāk kā {max} dienas.',
    one: 'Izvēlieties ne vairāk kā {max} dienu.',
    other: 'Izvēlieties ne vairāk kā {max} dienas.',
  },
  reversed: 'Beigu datums ir pirms sākuma datuma.',
  unavailable: 'Diapazonā ir iekļauts nepieejams datums.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Izvēlēties laiku',
  clear: 'Notīrīt',
  timeList: 'Laiki',
  rangeUnderflow: 'Agrākā atļautā vērtība: {min}.',
  rangeOverflow: 'Vēlākā atļautā vērtība: {max}.',
  unavailable: 'Šis laiks nav pieejams.',
  now: 'Tagad',
  apply: 'Lietot',
  cancel: 'Atcelt',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Izvēlēties laiku',
  startTime: 'Sākuma laiks',
  endTime: 'Beigu laiks',
  apply: 'Lietot',
  cancel: 'Atcelt',
  clear: 'Notīrīt',
  now: 'Tagad',
  presets: 'Sagatavotie diapazoni',
  rangeUnderflow: 'Agrākā atļautā vērtība: {min}.',
  rangeOverflow: 'Vēlākā atļautā vērtība: {max}.',
  unavailable: 'Šis laiks nav pieejams.',
});
