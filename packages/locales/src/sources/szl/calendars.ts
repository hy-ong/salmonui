// Silesian text of the @salmonui/calendars families (Ślabikŏrz spelling).

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Piyrwyjszy miesiōnc',
  nextMonth: 'Nastympny miesiōnc',
  previousYear: 'Piyrwyjszy rok',
  nextYear: 'Nastympny rok',
  previousDecade: 'Piyrwyjszŏ dekada',
  nextDecade: 'Nastympnŏ dekada',
  today: 'Dzisiej',
  weekNumber: 'Tydz.',
  weekNumberHeader: 'Tydziyń',
  weekNumberLabel: 'Tydziyń {week}',
  rangeStartSelected: 'Datum poczōntku: {date}',
  selectedRange: '{start} – {end}, liczba dni: {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'rrrr',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'rok',
  monthLabel: 'miesiōnc',
  dayLabel: 'dziyń',
  hourLabel: 'godzina',
  minuteLabel: 'minuta',
  secondLabel: 'sekunda',
  dayPeriodLabel: 'AM/PM',
  empty: 'Prōżne',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Wybier datum',
  chooseDateTime: 'Wybier datum i czas',
  clear: 'Wypucuj',
  close: 'Zawrzij',
  time: 'Czas',
  timeList: 'Godziny',
  rangeUnderflow: 'Wybier {min} abo niyskorzij.',
  rangeOverflow: 'Wybier {max} abo wczaśnij.',
  unavailable: 'Tyn dziyń niy je dostympny.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Wybier zakres datumōw',
  startDate: 'Datum poczōntku',
  endDate: 'Datum kōńca',
  presets: 'Gotowe zakresy',
  apply: 'Zastosuj',
  cancel: 'Ôdwołej',
  clear: 'Wypucuj',
  selectedDays: 'Liczba dni: {count}',
  noRange: 'Niy ma wybranego zakresu',
  rangeUnderflow: 'Wybier {min} abo niyskorzij.',
  rangeOverflow: 'Wybier {max} abo wczaśnij.',
  tooShort: 'Nojmynij dni: {min}.',
  tooLong: 'Nojwiyncyj dni: {max}.',
  reversed: 'Kōniec zakresu je przed jego poczōntkym.',
  unavailable: 'Zakres mŏ niydostympny dziyń.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Wybier czas',
  clear: 'Wypucuj',
  timeList: 'Godziny',
  rangeUnderflow: 'Wybier {min} abo niyskorzij.',
  rangeOverflow: 'Wybier {max} abo wczaśnij.',
  unavailable: 'Ta godzina niy je dostympnŏ.',
});
