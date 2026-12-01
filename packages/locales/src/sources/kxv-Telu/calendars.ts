// Kuvi (Telugu script) text of the @salmonui/calendars families.
// Date words follow CLDR: barsa (year), lenju (month), vara (week), dina (day), belā (hour, time).
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'పుర్బ లెంజు',
  nextMonth: 'ఆగామీ లెంజు',
  previousYear: 'పుర్బ బర్స',
  nextYear: 'ఆగామీ బర్స',
  previousDecade: 'పుర్బ దస్ బర్స',
  nextDecade: 'ఆగామీ దస్ బర్స',
  today: 'ఇంజు',
  weekNumber: 'వ',
  weekNumberHeader: 'వరా',
  weekNumberLabel: 'వరా {week}',
  rangeStartSelected: 'ఆరంభ తారిఖ్: {date}',
  selectedRange: '{start} – {end}, {count} దిన',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'బబబబ',
  monthPlaceholder: 'లల',
  dayPlaceholder: 'దద',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ఎ ఎమ్',
  yearLabel: 'బర్స',
  monthLabel: 'లెంజు',
  dayLabel: 'దిన',
  hourLabel: 'బెలా',
  minuteLabel: 'మినిట్',
  secondLabel: 'సెకెండ్',
  dayPeriodLabel: 'ఎ ఎమ్/పి ఎమ్',
  empty: 'ఖాలి',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'తారిఖ్ బాఛా కిము',
  chooseDateTime: 'తారిఖ్ అడె బెలా బాఛా కిము',
  clear: 'సఫా కిము',
  close: 'బంద్ కిము',
  time: 'బెలా',
  timeList: 'బెలా తాలికా',
  rangeUnderflow: 'న్యుంతమ్ తారిఖ్: {min}.',
  rangeOverflow: 'అధికతమ్ తారిఖ్: {max}.',
  unavailable: 'ఈ తారిఖ్ ఉపలబ్ధ నాఇ.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'తారిఖ్ సీమా బాఛా కిము',
  startDate: 'ఆరంభ తారిఖ్',
  endDate: 'సెస తారిఖ్',
  presets: 'బాఛా సీమా',
  apply: 'లాగు కిము',
  cancel: 'బాతిల్ కిము',
  clear: 'సఫా కిము',
  selectedDays: '{count} దిన',
  noRange: 'సీమా బాఛా నాఇ',
  rangeUnderflow: 'న్యుంతమ్ తారిఖ్: {min}.',
  rangeOverflow: 'అధికతమ్ తారిఖ్: {max}.',
  tooShort: 'న్యుంతమ్ {min} దిన బాఛా కిము.',
  tooLong: 'అధికతమ్ {max} దిన బాఛా కిము.',
  reversed: 'సెస తారిఖ్ ఆరంభ తారిఖ్ పుర్బ.',
  unavailable: 'సీమా తి తారిఖ్ ఉపలబ్ధ నాఇ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'బెలా బాఛా కిము',
  clear: 'సఫా కిము',
  timeList: 'బెలా తాలికా',
  rangeUnderflow: 'న్యుంతమ్ బెలా: {min}.',
  rangeOverflow: 'అధికతమ్ బెలా: {max}.',
  unavailable: 'ఈ బెలా ఉపలబ్ధ నాఇ.',
});
