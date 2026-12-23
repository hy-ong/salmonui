// Armenian (Eastern) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Նախորդ ամիս',
  nextMonth: 'Հաջորդ ամիս',
  previousYear: 'Նախորդ տարի',
  nextYear: 'Հաջորդ տարի',
  previousDecade: 'Նախորդ տասնամյակ',
  nextDecade: 'Հաջորդ տասնամյակ',
  today: 'Այսօր',
  quarterLabel: 'Եռամսյակ {quarter}',
  weekNumber: 'Շբթ.',
  weekNumberHeader: 'Շաբաթ',
  weekNumberLabel: 'Շաբաթ {week}',
  rangeStartSelected: 'Ընտրված սկզբի ամսաթիվը՝ {date}',
  rangeEndSelected: 'Ընտրված ավարտի ամսաթիվը՝ {date}',
  selectedRange: '{start} – {end}, {count} օր',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'տտտտ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'աա',
  weekPlaceholder: '––',
  dayPlaceholder: 'օօ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  // Intl also formats the Armenian day periods as AM and PM.
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'տարի',
  quarterLabel: 'եռամսյակ',
  monthLabel: 'ամիս',
  weekLabel: 'շաբաթ',
  dayLabel: 'օր',
  hourLabel: 'ժամ',
  minuteLabel: 'րոպե',
  secondLabel: 'վայրկյան',
  dayPeriodLabel: 'AM/PM',
  empty: 'Դատարկ է',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Ընտրել ամսաթիվ',
  chooseDateTime: 'Ընտրել ամսաթիվ և ժամ',
  clear: 'Մաքրել',
  close: 'Փակել',
  time: 'Ժամ',
  timeList: 'Ժամեր',
  rangeUnderflow: 'Ամենավաղ հասանելի արժեքը՝ {min}',
  rangeOverflow: 'Ամենաուշ հասանելի արժեքը՝ {max}',
  unavailable: 'Այս ամսաթիվը հասանելի չէ։',
  now: 'Հիմա',
  apply: 'Կիրառել',
  cancel: 'Չեղարկել',
  presets: 'Պատրաստի տարբերակներ',
  removeDate: 'Հեռացնել «{date}»',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Ընտրել ամսաթվերի միջակայք',
  startDate: 'Սկզբի ամսաթիվ',
  endDate: 'Ավարտի ամսաթիվ',
  startTime: 'Սկզբի ժամ',
  endTime: 'Ավարտի ժամ',
  presets: 'Պատրաստի միջակայքեր',
  apply: 'Կիրառել',
  cancel: 'Չեղարկել',
  clear: 'Մաքրել',
  selectedDays: '{count} օր',
  noRange: 'Միջակայք ընտրված չէ',
  rangeUnderflow: 'Ամենավաղ հասանելի արժեքը՝ {min}',
  rangeOverflow: 'Ամենաուշ հասանելի արժեքը՝ {max}',
  tooShort: 'Ընտրեք առնվազն {min} օր։',
  tooLong: 'Ընտրեք առավելագույնը {max} օր։',
  reversed: 'Ավարտի ամսաթիվը նախորդում է սկզբի ամսաթվին։',
  unavailable: 'Միջակայքը ներառում է անհասանելի ամսաթիվ։',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Ընտրել ժամը',
  clear: 'Մաքրել',
  timeList: 'Ժամեր',
  rangeUnderflow: 'Ամենավաղ հասանելի ժամը՝ {min}',
  rangeOverflow: 'Ամենաուշ հասանելի ժամը՝ {max}',
  unavailable: 'Այս ժամը հասանելի չէ։',
  now: 'Հիմա',
  apply: 'Կիրառել',
  cancel: 'Չեղարկել',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Ընտրել ժամը',
  startTime: 'Սկզբի ժամ',
  endTime: 'Ավարտի ժամ',
  apply: 'Կիրառել',
  cancel: 'Չեղարկել',
  clear: 'Մաքրել',
  now: 'Հիմա',
  presets: 'Պատրաստի միջակայքեր',
  rangeUnderflow: 'Ամենավաղ հասանելի ժամը՝ {min}',
  rangeOverflow: 'Ամենաուշ հասանելի ժամը՝ {max}',
  unavailable: 'Այս ժամը հասանելի չէ։',
});
