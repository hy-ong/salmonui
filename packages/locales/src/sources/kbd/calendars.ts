// Kabardian text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

// A noun keeps its singular form after a number, so the counts need no plural forms.
export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'БлэкӀа мазэ',
  nextMonth: 'КъыкӀэлъыкӀуэ мазэ',
  previousYear: 'БлэкӀа илъэс',
  nextYear: 'КъыкӀэлъыкӀуэ илъэс',
  previousDecade: 'БлэкӀа илъэсипщӀ',
  nextDecade: 'КъыкӀэлъыкӀуэ илъэсипщӀ',
  today: 'Нобэ',
  weekNumber: 'Тхь.',
  weekNumberHeader: 'Тхьэмахуэ',
  weekNumberLabel: 'Тхьэмахуэ {week}',
  rangeStartSelected: 'ЩӀэдзапӀэ датэу къыхэхащ: {date}',
  selectedRange: '{start} – {end}, махуэ {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ииии',
  monthPlaceholder: 'мм',
  dayPlaceholder: 'мх',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'илъэс',
  monthLabel: 'мазэ',
  dayLabel: 'махуэ',
  hourLabel: 'сыхьэт',
  minuteLabel: 'дакъикъэ',
  secondLabel: 'секунд',
  dayPeriodLabel: 'AM/PM',
  empty: 'НэщӀ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Датэ къыхэх',
  chooseDateTime: 'Датэрэ зэманрэ къыхэх',
  clear: 'Гъэкъабзэ',
  close: 'ЗэхуэщӀ',
  time: 'Зэман',
  timeList: 'Зэманхэр',
  rangeUnderflow: 'Нэхъ пасэр: {min}.',
  rangeOverflow: 'Нэхъ кӀасэр: {max}.',
  unavailable: 'Мы датэр къыхэпх хъунукъым.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ПӀалъэ къыхэх',
  startDate: 'ЩӀэдзапӀэ датэр',
  endDate: 'КӀэух датэр',
  presets: 'Хьэзыр пӀалъэхэр',
  apply: 'Къэгъэсэбэп',
  cancel: 'Щыгъэт',
  clear: 'Гъэкъабзэ',
  selectedDays: 'махуэ {count}',
  noRange: 'ПӀалъэ къыхэхакъым',
  rangeUnderflow: 'Нэхъ пасэр: {min}.',
  rangeOverflow: 'Нэхъ кӀасэр: {max}.',
  tooShort: 'Махуэ {min} нэхърэ мынэхъ мащӀэу къыхэх.',
  tooLong: 'Махуэ {max} нэхърэ мынэхъыбэу къыхэх.',
  reversed: 'КӀэух датэр щӀэдзапӀэ датэм ипэ итщ.',
  unavailable: 'ПӀалъэм къыхэпх мыхъуну махуэ хэтщ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Зэман къыхэх',
  clear: 'Гъэкъабзэ',
  timeList: 'Зэманхэр',
  rangeUnderflow: 'Нэхъ пасэр: {min}.',
  rangeOverflow: 'Нэхъ кӀасэр: {max}.',
  unavailable: 'Мы зэманыр къыхэпх хъунукъым.',
});
