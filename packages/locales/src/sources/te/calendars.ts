// Telugu text of the @salmonui/calendars families.

import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'మునుపటి నెల',
  nextMonth: 'తర్వాతి నెల',
  previousYear: 'మునుపటి సంవత్సరం',
  nextYear: 'తర్వాతి సంవత్సరం',
  previousDecade: 'మునుపటి దశాబ్దం',
  nextDecade: 'తర్వాతి దశాబ్దం',
  today: 'ఈ రోజు',
  quarterLabel: 'త్రై{quarter}',
  weekNumber: 'వా.',
  weekNumberHeader: 'వారం',
  weekNumberLabel: 'వారం {week}',
  rangeStartSelected: 'ప్రారంభ తేదీగా ఎంచుకున్నది: {date}',
  rangeEndSelected: 'ముగింపు తేదీగా ఎంచుకున్నది: {date}',
  selectedRange: { one: '{start} – {end}, {count} రోజు', other: '{start} – {end}, {count} రోజులు' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'సం.',
  quarterPlaceholder: '–',
  monthPlaceholder: 'నెల',
  weekPlaceholder: '––',
  dayPlaceholder: 'రోజు',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'సంవత్సరం',
  quarterLabel: 'త్రైమాసికం',
  monthLabel: 'నెల',
  weekLabel: 'వారము',
  dayLabel: 'రోజు',
  hourLabel: 'గంట',
  minuteLabel: 'నిమిషం',
  secondLabel: 'సెకను',
  dayPeriodLabel: 'AM/PM',
  empty: 'ఖాళీ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'తేదీని ఎంచుకోండి',
  chooseDateTime: 'తేదీ, సమయాన్ని ఎంచుకోండి',
  clear: 'క్లియర్ చేయండి',
  close: 'మూసివేయండి',
  time: 'సమయం',
  timeList: 'సమయాలు',
  rangeUnderflow: '{min} లేదా ఆ తర్వాతి విలువను ఎంచుకోండి.',
  rangeOverflow: '{max} లేదా అంతకు ముందు విలువను ఎంచుకోండి.',
  unavailable: 'ఈ తేదీ అందుబాటులో లేదు.',
  now: 'ఇప్పుడు',
  apply: 'వర్తింపజేయండి',
  cancel: 'రద్దు చేయండి',
  presets: 'ముందే సిద్ధం చేసిన పరిధులు',
  removeDate: 'తీసివేయండి: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'తేదీల పరిధిని ఎంచుకోండి',
  startDate: 'ప్రారంభ తేదీ',
  endDate: 'ముగింపు తేదీ',
  startTime: 'ప్రారంభ సమయం',
  endTime: 'ముగింపు సమయం',
  presets: 'ముందే సిద్ధం చేసిన పరిధులు',
  apply: 'వర్తింపజేయండి',
  cancel: 'రద్దు చేయండి',
  clear: 'క్లియర్ చేయండి',
  selectedDays: { one: '{count} రోజు', other: '{count} రోజులు' },
  noRange: 'పరిధిని ఎంచుకోలేదు',
  rangeUnderflow: '{min} లేదా ఆ తర్వాతి విలువను ఎంచుకోండి.',
  rangeOverflow: '{max} లేదా అంతకు ముందు విలువను ఎంచుకోండి.',
  tooShort: { one: 'కనీసం {min} రోజును ఎంచుకోండి.', other: 'కనీసం {min} రోజులను ఎంచుకోండి.' },
  tooLong: { one: 'గరిష్ఠంగా {max} రోజును ఎంచుకోండి.', other: 'గరిష్ఠంగా {max} రోజులను ఎంచుకోండి.' },
  reversed: 'ముగింపు తేదీ ప్రారంభ తేదీ కంటే ముందు ఉంది.',
  unavailable: 'ఈ పరిధిలో అందుబాటులో లేని తేదీ ఉంది.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'సమయాన్ని ఎంచుకోండి',
  clear: 'క్లియర్ చేయండి',
  timeList: 'సమయాలు',
  rangeUnderflow: '{min} లేదా ఆ తర్వాతి విలువను ఎంచుకోండి.',
  rangeOverflow: '{max} లేదా అంతకు ముందు విలువను ఎంచుకోండి.',
  unavailable: 'ఈ సమయం అందుబాటులో లేదు.',
  now: 'ఇప్పుడు',
  apply: 'వర్తింపజేయండి',
  cancel: 'రద్దు చేయండి',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'సమయాన్ని ఎంచుకోండి',
  startTime: 'ప్రారంభ సమయం',
  endTime: 'ముగింపు సమయం',
  apply: 'వర్తింపజేయండి',
  cancel: 'రద్దు చేయండి',
  clear: 'క్లియర్ చేయండి',
  now: 'ఇప్పుడు',
  presets: 'ముందే సిద్ధం చేసిన పరిధులు',
  rangeUnderflow: '{min} లేదా ఆ తర్వాతి విలువను ఎంచుకోండి.',
  rangeOverflow: '{max} లేదా అంతకు ముందు విలువను ఎంచుకోండి.',
  unavailable: 'ఈ సమయం అందుబాటులో లేదు.',
});
