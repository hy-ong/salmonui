// Māori text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Marama o mua',
  nextMonth: 'Marama e whai ake',
  previousYear: 'Tau o mua',
  nextYear: 'Tau e whai ake',
  previousDecade: 'Ngahurutanga o mua',
  nextDecade: 'Ngahurutanga e whai ake',
  today: 'Tēnei rā',
  weekNumber: 'Wiki',
  weekNumberHeader: 'Wiki',
  weekNumberLabel: 'Wiki {week}',
  rangeStartSelected: 'Kua tīpakohia te rā tīmata: {date}',
  selectedRange: { other: '{start} – {end}, {count} rā' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'tttt',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'rr',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'tau',
  monthLabel: 'marama',
  dayLabel: 'rā',
  hourLabel: 'hāora',
  minuteLabel: 'meneti',
  secondLabel: 'hēkona',
  dayPeriodLabel: 'AM/PM',
  empty: 'Kau',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Kōwhiria te rā',
  chooseDateTime: 'Kōwhiria te rā me te wā',
  clear: 'Ūkuia',
  close: 'Katia',
  time: 'Wā',
  timeList: 'Ngā wā',
  rangeUnderflow: 'Kōwhiria te {min}, he rā ō muri rānei.',
  rangeOverflow: 'Kōwhiria te {max}, he rā ō mua rānei.',
  unavailable: 'Kāore tēnei rā e wātea ana.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Kōwhiria te awhe rā',
  startDate: 'Rā tīmata',
  endDate: 'Rā mutunga',
  presets: 'Ngā tautuhinga tōmua',
  apply: 'Whakahāngaia',
  cancel: 'Whakakorea',
  clear: 'Ūkuia',
  selectedDays: { other: '{count} rā' },
  noRange: 'Kāore he awhe i tīpakohia',
  rangeUnderflow: 'Kōwhiria te {min}, he rā ō muri rānei.',
  rangeOverflow: 'Kōwhiria te {max}, he rā ō mua rānei.',
  tooShort: { other: 'Kōwhiria kia {min} rā neke atu.' },
  tooLong: { other: 'Kōwhiria kia {max} rā heke iho.' },
  reversed: 'Kei mua te rā mutunga i te rā tīmata.',
  unavailable: 'Kei roto i te awhe tētahi rā kāore e wātea ana.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Kōwhiria te wā',
  clear: 'Ūkuia',
  timeList: 'Ngā wā',
  rangeUnderflow: 'Kōwhiria te {min}, he wā ō muri rānei.',
  rangeOverflow: 'Kōwhiria te {max}, he wā ō mua rānei.',
  unavailable: 'Kāore tēnei wā e wātea ana.',
});
