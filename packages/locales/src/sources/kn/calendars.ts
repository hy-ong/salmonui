// Kannada text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'ಹಿಂದಿನ ತಿಂಗಳು',
  nextMonth: 'ಮುಂದಿನ ತಿಂಗಳು',
  previousYear: 'ಹಿಂದಿನ ವರ್ಷ',
  nextYear: 'ಮುಂದಿನ ವರ್ಷ',
  previousDecade: 'ಹಿಂದಿನ ದಶಕ',
  nextDecade: 'ಮುಂದಿನ ದಶಕ',
  today: 'ಇಂದು',
  quarterLabel: 'ತ್ರೈ {quarter}',
  weekNumber: 'ವಾ',
  weekNumberHeader: 'ವಾರ',
  weekNumberLabel: 'ವಾರ {week}',
  rangeStartSelected: 'ಆಯ್ಕೆಮಾಡಿದ ಪ್ರಾರಂಭ ದಿನಾಂಕ: {date}',
  rangeEndSelected: 'ಆಯ್ಕೆಮಾಡಿದ ಅಂತಿಮ ದಿನಾಂಕ: {date}',
  selectedRange: { one: '{start} – {end}, {count} ದಿನ', other: '{start} – {end}, {count} ದಿನಗಳು' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ವವವವ',
  quarterPlaceholder: '–',
  monthPlaceholder: 'ತಿತಿ',
  weekPlaceholder: '––',
  dayPlaceholder: 'ದಿದಿ',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ವರ್ಷ',
  quarterLabel: 'ತ್ರೈಮಾಸಿಕ',
  monthLabel: 'ತಿಂಗಳು',
  weekLabel: 'ವಾರ',
  dayLabel: 'ದಿನ',
  hourLabel: 'ಗಂಟೆ',
  minuteLabel: 'ನಿಮಿಷ',
  secondLabel: 'ಸೆಕೆಂಡ್',
  dayPeriodLabel: 'ಪೂರ್ವಾಹ್ನ/ಅಪರಾಹ್ನ',
  empty: 'ಖಾಲಿ',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  chooseDateTime: 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  close: 'ಮುಚ್ಚಿ',
  time: 'ಸಮಯ',
  timeList: 'ಸಮಯಗಳ ಪಟ್ಟಿ',
  rangeUnderflow: '{min} ಅಥವಾ ಅದರ ನಂತರದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  rangeOverflow: '{max} ಅಥವಾ ಅದರ ಹಿಂದಿನದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  unavailable: 'ಈ ದಿನಾಂಕ ಲಭ್ಯವಿಲ್ಲ.',
  now: 'ಈಗ',
  apply: 'ಅನ್ವಯಿಸಿ',
  cancel: 'ರದ್ದುಮಾಡಿ',
  presets: 'ಪೂರ್ವನಿಗದಿತ ಆಯ್ಕೆಗಳು',
  removeDate: 'ತೆಗೆದುಹಾಕಿ: {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ದಿನಾಂಕ ವ್ಯಾಪ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  startDate: 'ಪ್ರಾರಂಭ ದಿನಾಂಕ',
  endDate: 'ಅಂತಿಮ ದಿನಾಂಕ',
  startTime: 'ಪ್ರಾರಂಭ ಸಮಯ',
  endTime: 'ಅಂತಿಮ ಸಮಯ',
  presets: 'ಪೂರ್ವನಿಗದಿತ ಆಯ್ಕೆಗಳು',
  apply: 'ಅನ್ವಯಿಸಿ',
  cancel: 'ರದ್ದುಮಾಡಿ',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  selectedDays: { one: '{count} ದಿನ', other: '{count} ದಿನಗಳು' },
  noRange: 'ಯಾವುದೇ ವ್ಯಾಪ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿಲ್ಲ',
  rangeUnderflow: '{min} ಅಥವಾ ಅದರ ನಂತರದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  rangeOverflow: '{max} ಅಥವಾ ಅದರ ಹಿಂದಿನದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  tooShort: { one: 'ಕನಿಷ್ಠ {min} ದಿನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.', other: 'ಕನಿಷ್ಠ {min} ದಿನಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.' },
  tooLong: { one: 'ಗರಿಷ್ಠ {max} ದಿನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.', other: 'ಗರಿಷ್ಠ {max} ದಿನಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.' },
  reversed: 'ಅಂತಿಮ ದಿನಾಂಕವು ಪ್ರಾರಂಭ ದಿನಾಂಕಕ್ಕಿಂತ ಮೊದಲು ಇದೆ.',
  unavailable: 'ಈ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲದ ದಿನಾಂಕವಿದೆ.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  timeList: 'ಸಮಯಗಳ ಪಟ್ಟಿ',
  rangeUnderflow: '{min} ಅಥವಾ ಅದರ ನಂತರದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  rangeOverflow: '{max} ಅಥವಾ ಅದರ ಹಿಂದಿನದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  unavailable: 'ಈ ಸಮಯ ಲಭ್ಯವಿಲ್ಲ.',
  now: 'ಈಗ',
  apply: 'ಅನ್ವಯಿಸಿ',
  cancel: 'ರದ್ದುಮಾಡಿ',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  startTime: 'ಪ್ರಾರಂಭ ಸಮಯ',
  endTime: 'ಅಂತಿಮ ಸಮಯ',
  apply: 'ಅನ್ವಯಿಸಿ',
  cancel: 'ರದ್ದುಮಾಡಿ',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  now: 'ಈಗ',
  presets: 'ಪೂರ್ವನಿಗದಿತ ಆಯ್ಕೆಗಳು',
  rangeUnderflow: '{min} ಅಥವಾ ಅದರ ನಂತರದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  rangeOverflow: '{max} ಅಥವಾ ಅದರ ಹಿಂದಿನದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  unavailable: 'ಈ ಸಮಯ ಲಭ್ಯವಿಲ್ಲ.',
});
