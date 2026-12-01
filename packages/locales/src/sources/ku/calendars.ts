// Northern Kurdish (Kurmanji) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Meha berê',
  nextMonth: 'Meha piştre',
  previousYear: 'Sala berê',
  nextYear: 'Sala piştre',
  previousDecade: 'Dehsala berê',
  nextDecade: 'Dehsala piştre',
  today: 'Îro',
  weekNumber: 'Hf',
  weekNumberHeader: 'Hefte',
  weekNumberLabel: 'Hefte {week}',
  rangeStartSelected: '{date} wekî dîroka destpêkê hat hilbijartin',
  selectedRange: { one: '{start} – {end}, {count} roj', other: '{start} – {end}, {count} roj' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ssss',
  monthPlaceholder: 'mm',
  dayPlaceholder: 'rr',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'BN',
  yearLabel: 'sal',
  monthLabel: 'meh',
  dayLabel: 'roj',
  hourLabel: 'saet',
  minuteLabel: 'deqîqe',
  secondLabel: 'saniye',
  dayPeriodLabel: 'BN/PN',
  empty: 'Vala',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Dîrokê hilbijêre',
  chooseDateTime: 'Dîrok û demê hilbijêre',
  clear: 'Paqij bike',
  close: 'Bigire',
  time: 'Dem',
  timeList: 'Dem',
  rangeUnderflow: 'Dîrokeke ji {min} û pê ve hilbijêre.',
  rangeOverflow: 'Dîrokeke heta {max} hilbijêre.',
  unavailable: 'Ev dîrok ne berdest e.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Navbera dîrokan hilbijêre',
  startDate: 'Dîroka destpêkê',
  endDate: 'Dîroka dawiyê',
  presets: 'Amadekirî',
  apply: 'Bisepîne',
  cancel: 'Betal bike',
  clear: 'Paqij bike',
  selectedDays: { one: '{count} roj', other: '{count} roj' },
  noRange: 'Tu navber nehatiye hilbijartin',
  rangeUnderflow: 'Dîrokeke ji {min} û pê ve hilbijêre.',
  rangeOverflow: 'Dîrokeke heta {max} hilbijêre.',
  tooShort: { one: 'Herî kêm {min} roj hilbijêre.', other: 'Herî kêm {min} roj hilbijêre.' },
  tooLong: { one: 'Herî zêde {max} roj hilbijêre.', other: 'Herî zêde {max} roj hilbijêre.' },
  reversed: 'Dîroka dawiyê berî dîroka destpêkê ye.',
  unavailable: 'Di navberê de dîrokeke ne berdest heye.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Demê hilbijêre',
  clear: 'Paqij bike',
  timeList: 'Dem',
  rangeUnderflow: 'Demeke ji {min} û pê ve hilbijêre.',
  rangeOverflow: 'Demeke heta {max} hilbijêre.',
  unavailable: 'Ev dem ne berdest e.',
});
