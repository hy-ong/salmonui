// Chiga (Rukiga) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Omwezi ogwabanza',
  nextMonth: 'Omwezi ogurikukurataho',
  previousYear: 'Omwaka ogwabanza',
  nextYear: 'Omwaka ogurikukurataho',
  previousDecade: 'Emyaka ikumi eyabanza',
  nextDecade: 'Emyaka ikumi erikukurataho',
  today: 'Erizooba',
  weekNumber: 'Esd.',
  weekNumberHeader: 'Esande',
  weekNumberLabel: 'Esande {week}',
  rangeStartSelected: 'Eizooba ry’okutandika ritooranirwe: {date}',
  selectedRange: { one: '{start} – {end}, eizooba {count}', other: '{start} – {end}, ebiro {count}' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: '––––',
  monthPlaceholder: '––',
  dayPlaceholder: '––',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'omwaka',
  monthLabel: 'omwezi',
  dayLabel: 'eizooba',
  hourLabel: 'shaaha',
  minuteLabel: 'edakiika',
  secondLabel: 'esekendi',
  dayPeriodLabel: 'Nyomushana/nyekiro',
  empty: 'Tihariho kintu',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Toorana eizooba',
  chooseDateTime: 'Toorana eizooba n’obwire',
  clear: 'Siimuura',
  close: 'Kinga',
  time: 'Obwire',
  timeList: 'Obwire',
  rangeUnderflow: 'Toorana {min} nari enyuma yaho.',
  rangeOverflow: 'Toorana {max} nari kare yaho.',
  unavailable: 'Eizooba eri tirikutooranwa.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Toorana ebiro kuruga aha kuhika aha',
  startDate: 'Eizooba ry’okutandika',
  endDate: 'Eizooba ry’okuheruka',
  presets: 'Ebitebeekanisiibwe',
  apply: 'Kozesa',
  cancel: 'Sazamu',
  clear: 'Siimuura',
  selectedDays: { one: 'Eizooba {count}', other: 'Ebiro {count}' },
  noRange: 'Tihariho biro bitooranirwe',
  rangeUnderflow: 'Toorana {min} nari enyuma yaho.',
  rangeOverflow: 'Toorana {max} nari kare yaho.',
  tooShort: { one: 'Toorana eizooba {min} nari kurenga.', other: 'Toorana ebiro {min} nari kurenga.' },
  tooLong: { one: 'Toorana eizooba {max} kwonka.', other: 'Toorana ebiro bitarikurenga {max}.' },
  reversed: 'Eizooba ry’okuheruka riri kare kurusha ery’okutandika.',
  unavailable: 'Omu biro ebitooranirwe harimu eizooba eritarikutooranwa.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Toorana obwire',
  clear: 'Siimuura',
  timeList: 'Obwire',
  rangeUnderflow: 'Toorana {min} nari enyuma yaho.',
  rangeOverflow: 'Toorana {max} nari kare yaho.',
  unavailable: 'Obwire obu tiburikutooranwa.',
});
