// Adyghe text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

// A noun keeps its singular form after a number, so the counts need no plural forms.
export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'БлэкӀыгъэ мазэ',
  nextMonth: 'КъыкӀэлъыкӀорэ мазэ',
  previousYear: 'БлэкӀыгъэ илъэс',
  nextYear: 'КъыкӀэлъыкӀорэ илъэс',
  previousDecade: 'БлэкӀыгъэ илъэсипшӀ',
  nextDecade: 'КъыкӀэлъыкӀорэ илъэсипшӀ',
  today: 'Непэ',
  weekNumber: 'Тхь.',
  weekNumberHeader: 'Тхьамафэ',
  weekNumberLabel: 'Тхьамафэ {week}',
  rangeStartSelected: 'Ублэгъу датэу хахыгъ: {date}',
  selectedRange: '{start} – {end}, мафэ {count}',
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ииии',
  monthPlaceholder: 'мм',
  dayPlaceholder: 'мф',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'илъэс',
  monthLabel: 'мазэ',
  dayLabel: 'мафэ',
  hourLabel: 'сыхьат',
  minuteLabel: 'такъикъ',
  secondLabel: 'нэгъэупӀэпӀэгъу',
  dayPeriodLabel: 'AM/PM',
  empty: 'НэкӀ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Датэ хэх',
  chooseDateTime: 'Датэрэ уахътэрэ хэх',
  clear: 'Гъэкъабз',
  close: 'ЗэфашӀ',
  time: 'Уахътэ',
  timeList: 'Уахътэхэр',
  rangeUnderflow: 'Анахь пасэр: {min}.',
  rangeOverflow: 'Анахь кӀасэр: {max}.',
  unavailable: 'Мы датэр хэпхы хъущтэп.',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ПӀалъэ хэх',
  startDate: 'Ублэгъу датэр',
  endDate: 'КӀэух датэр',
  presets: 'Гъэхьазырыгъэ пӀалъэхэр',
  apply: 'Гъэфед',
  cancel: 'Щыгъэзый',
  clear: 'Гъэкъабз',
  selectedDays: 'мафэ {count}',
  noRange: 'ПӀалъэ хэхыгъэп',
  rangeUnderflow: 'Анахь пасэр: {min}.',
  rangeOverflow: 'Анахь кӀасэр: {max}.',
  tooShort: 'Мафэ {min} нахьи нахь макӀэ мыхъоу хэх.',
  tooLong: 'Мафэ {max} нахьи нахь бэ мыхъоу хэх.',
  reversed: 'КӀэух датэр ублэгъу датэм ыпэ ит.',
  unavailable: 'ПӀалъэм хэпхы мыхъущт мафэ хэт.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Уахътэ хэх',
  clear: 'Гъэкъабз',
  timeList: 'Уахътэхэр',
  rangeUnderflow: 'Анахь пасэр: {min}.',
  rangeOverflow: 'Анахь кӀасэр: {max}.',
  unavailable: 'Мы уахътэр хэпхы хъущтэп.',
});
