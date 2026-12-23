// Finnish text of the @salmonui/calendars families. Dates and times stand
// after a colon or between dashes, so that they need no case ending.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'Edellinen kuukausi',
  nextMonth: 'Seuraava kuukausi',
  previousYear: 'Edellinen vuosi',
  nextYear: 'Seuraava vuosi',
  previousDecade: 'Edellinen vuosikymmen',
  nextDecade: 'Seuraava vuosikymmen',
  today: 'Tänään',
  quarterLabel: 'Q{quarter}',
  weekNumber: 'Vk',
  weekNumberHeader: 'Viikko',
  weekNumberLabel: 'Viikko {week}',
  rangeStartSelected: 'Valittu alkamispäivä: {date}',
  rangeEndSelected: 'Valittu päättymispäivä: {date}',
  selectedRange: { one: '{start} – {end}, {count} päivä', other: '{start} – {end}, {count} päivää' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'vvvv',
  quarterPlaceholder: '–',
  monthPlaceholder: 'kk',
  weekPlaceholder: '––',
  dayPlaceholder: 'pp',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'ap.',
  yearLabel: 'vuosi',
  quarterLabel: 'vuosineljännes',
  monthLabel: 'kuukausi',
  weekLabel: 'viikko',
  dayLabel: 'päivä',
  hourLabel: 'tunnit',
  minuteLabel: 'minuutit',
  secondLabel: 'sekunnit',
  dayPeriodLabel: 'ap./ip.',
  empty: 'Tyhjä',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'Valitse päivämäärä',
  chooseDateTime: 'Valitse päivämäärä ja kellonaika',
  clear: 'Tyhjennä',
  close: 'Sulje',
  time: 'Kellonaika',
  timeList: 'Kellonajat',
  rangeUnderflow: 'Aikaisin sallittu ajankohta: {min}.',
  rangeOverflow: 'Viimeinen sallittu ajankohta: {max}.',
  unavailable: 'Tämä päivämäärä ei ole valittavissa.',
  now: 'Nyt',
  apply: 'Käytä',
  cancel: 'Peruuta',
  presets: 'Valmiit vaihtoehdot',
  removeDate: 'Poista: {date}',
  moreDates: '+{count}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Valitse ajanjakso',
  startDate: 'Alkamispäivä',
  endDate: 'Päättymispäivä',
  startTime: 'Alkamisaika',
  endTime: 'Päättymisaika',
  presets: 'Valmiit ajanjaksot',
  apply: 'Käytä',
  cancel: 'Peruuta',
  clear: 'Tyhjennä',
  selectedDays: { one: '{count} päivä', other: '{count} päivää' },
  noRange: 'Ajanjaksoa ei ole valittu',
  rangeUnderflow: 'Aikaisin sallittu päivämäärä: {min}.',
  rangeOverflow: 'Viimeinen sallittu päivämäärä: {max}.',
  tooShort: { one: 'Valitse vähintään yksi päivä.', other: 'Valitse vähintään {min} päivää.' },
  tooLong: { one: 'Valitse enintään yksi päivä.', other: 'Valitse enintään {max} päivää.' },
  reversed: 'Päättymispäivä on ennen alkamispäivää.',
  unavailable: 'Ajanjaksoon sisältyy päivä, joka ei ole valittavissa.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'Valitse kellonaika',
  clear: 'Tyhjennä',
  timeList: 'Kellonajat',
  rangeUnderflow: 'Aikaisin sallittu kellonaika: {min}.',
  rangeOverflow: 'Viimeinen sallittu kellonaika: {max}.',
  unavailable: 'Tämä kellonaika ei ole valittavissa.',
  now: 'Nyt',
  apply: 'Käytä',
  cancel: 'Peruuta',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'Valitse kellonaika',
  startTime: 'Alkamisaika',
  endTime: 'Päättymisaika',
  apply: 'Käytä',
  cancel: 'Peruuta',
  clear: 'Tyhjennä',
  now: 'Nyt',
  presets: 'Valmiit ajanjaksot',
  rangeUnderflow: 'Aikaisin sallittu kellonaika: {min}.',
  rangeOverflow: 'Viimeinen sallittu kellonaika: {max}.',
  unavailable: 'Tämä kellonaika ei ole valittavissa.',
});
