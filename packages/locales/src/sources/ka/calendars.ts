// Georgian (Mkhedruli) text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'წინა თვე',
  nextMonth: 'შემდეგი თვე',
  previousYear: 'წინა წელი',
  nextYear: 'შემდეგი წელი',
  previousDecade: 'წინა ათწლეული',
  nextDecade: 'შემდეგი ათწლეული',
  today: 'დღეს',
  quarterLabel: 'კვ. {quarter}',
  weekNumber: 'კვრ',
  weekNumberHeader: 'კვირა',
  weekNumberLabel: 'კვირა {week}',
  rangeStartSelected: 'არჩეული საწყისი თარიღი: {date}',
  rangeEndSelected: 'არჩეული საბოლოო თარიღი: {date}',
  selectedRange: '{start} – {end}, {count} დღე',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'წწწწ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'თთ',
  weekPlaceholder: '––',
  dayPlaceholder: 'დდ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'წელი',
  quarterLabel: 'კვარტალი',
  monthLabel: 'თვე',
  weekLabel: 'კვირა',
  dayLabel: 'დღე',
  hourLabel: 'საათი',
  minuteLabel: 'წუთი',
  secondLabel: 'წამი',
  dayPeriodLabel: 'AM/PM',
  empty: 'ცარიელია',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'თარიღის არჩევა',
  chooseDateTime: 'თარიღისა და დროის არჩევა',
  clear: 'გასუფთავება',
  close: 'დახურვა',
  time: 'დრო',
  timeList: 'დროის სია',
  rangeUnderflow: 'აირჩიეთ {min} ან უფრო გვიანდელი.',
  rangeOverflow: 'აირჩიეთ {max} ან უფრო ადრეული.',
  unavailable: 'ეს თარიღი მიუწვდომელია.',
  now: 'ახლა',
  apply: 'გამოყენება',
  cancel: 'გაუქმება',
  presets: 'მზა ვარიანტები',
  removeDate: 'მოცილება: {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'თარიღების დიაპაზონის არჩევა',
  startDate: 'საწყისი თარიღი',
  endDate: 'საბოლოო თარიღი',
  startTime: 'საწყისი დრო',
  endTime: 'საბოლოო დრო',
  presets: 'მზა ვარიანტები',
  apply: 'გამოყენება',
  cancel: 'გაუქმება',
  clear: 'გასუფთავება',
  selectedDays: '{count} დღე',
  noRange: 'დიაპაზონი არჩეული არ არის',
  rangeUnderflow: 'აირჩიეთ {min} ან უფრო გვიანდელი.',
  rangeOverflow: 'აირჩიეთ {max} ან უფრო ადრეული.',
  tooShort: 'აირჩიეთ მინიმუმ {min} დღე.',
  tooLong: 'აირჩიეთ მაქსიმუმ {max} დღე.',
  reversed: 'საბოლოო თარიღი საწყის თარიღზე ადრეა.',
  unavailable: 'დიაპაზონი მიუწვდომელ თარიღს შეიცავს.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'დროის არჩევა',
  clear: 'გასუფთავება',
  timeList: 'დროის სია',
  rangeUnderflow: 'აირჩიეთ {min} ან უფრო გვიანდელი.',
  rangeOverflow: 'აირჩიეთ {max} ან უფრო ადრეული.',
  unavailable: 'ეს დრო მიუწვდომელია.',
  now: 'ახლა',
  apply: 'გამოყენება',
  cancel: 'გაუქმება',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'დროის არჩევა',
  startTime: 'საწყისი დრო',
  endTime: 'საბოლოო დრო',
  apply: 'გამოყენება',
  cancel: 'გაუქმება',
  clear: 'გასუფთავება',
  now: 'ახლა',
  presets: 'მზა ვარიანტები',
  rangeUnderflow: 'აირჩიეთ {min} ან უფრო გვიანდელი.',
  rangeOverflow: 'აირჩიეთ {max} ან უფრო ადრეული.',
  unavailable: 'ეს დრო მიუწვდომელია.',
});
