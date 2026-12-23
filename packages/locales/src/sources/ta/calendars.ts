// Tamil text of the @salmonui/calendars families.
import type { LocalePack } from '../../locale-pack.js';

export const calendar: LocalePack['calendar'] = /* @__PURE__ */ Object.freeze({
  previousMonth: 'முந்தைய மாதம்',
  nextMonth: 'அடுத்த மாதம்',
  previousYear: 'முந்தைய ஆண்டு',
  nextYear: 'அடுத்த ஆண்டு',
  previousDecade: 'முந்தைய பத்தாண்டு',
  nextDecade: 'அடுத்த பத்தாண்டு',
  today: 'இன்று',
  quarterLabel: 'காலாண்டு {quarter}',
  weekNumber: 'வா.',
  weekNumberHeader: 'வாரம்',
  weekNumberLabel: 'வாரம் {week}',
  rangeStartSelected: 'தேர்ந்தெடுத்த தொடக்கத் தேதி: {date}',
  rangeEndSelected: 'தேர்ந்தெடுத்த முடிவுத் தேதி: {date}',
  selectedRange: { one: '{start} முதல் {end} வரை, {count} நாள்', other: '{start} முதல் {end} வரை, {count} நாட்கள்' },
});

export const dateField: LocalePack['dateField'] = /* @__PURE__ */ Object.freeze({
  yearPlaceholder: 'ஆண்டு',
  quarterPlaceholder: '–',
  monthPlaceholder: 'மாதம்',
  weekPlaceholder: '––',
  dayPlaceholder: 'நாள்',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'ஆண்டு',
  quarterLabel: 'காலாண்டு',
  monthLabel: 'மாதம்',
  weekLabel: 'வாரம்',
  dayLabel: 'நாள்',
  hourLabel: 'மணி',
  minuteLabel: 'நிமிடம்',
  secondLabel: 'விநாடி',
  dayPeriodLabel: 'AM/PM',
  empty: 'காலியாக உள்ளது',
});

export const datePicker: LocalePack['datePicker'] = /* @__PURE__ */ Object.freeze({
  chooseDate: 'தேதியைத் தேர்ந்தெடு',
  chooseDateTime: 'தேதியையும் நேரத்தையும் தேர்ந்தெடு',
  clear: 'அழி',
  close: 'மூடு',
  time: 'நேரம்',
  timeList: 'நேரங்கள்',
  rangeUnderflow: '{min} அல்லது அதற்குப் பிந்தையதைத் தேர்ந்தெடுக்கவும்.',
  rangeOverflow: '{max} அல்லது அதற்கு முந்தையதைத் தேர்ந்தெடுக்கவும்.',
  unavailable: 'இந்தத் தேதி கிடைக்கவில்லை.',
  now: 'இப்போது',
  apply: 'பயன்படுத்து',
  cancel: 'ரத்துசெய்',
  presets: 'முன்னமைவுகள்',
  removeDate: 'அகற்று: {date}',
});

export const dateRangePicker: LocalePack['dateRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'தேதி வரம்பைத் தேர்ந்தெடு',
  startDate: 'தொடக்கத் தேதி',
  endDate: 'முடிவுத் தேதி',
  startTime: 'தொடக்க நேரம்',
  endTime: 'முடிவு நேரம்',
  presets: 'முன்னமைவுகள்',
  apply: 'பயன்படுத்து',
  cancel: 'ரத்துசெய்',
  clear: 'அழி',
  selectedDays: { one: '{count} நாள்', other: '{count} நாட்கள்' },
  noRange: 'வரம்பு எதுவும் தேர்ந்தெடுக்கப்படவில்லை',
  rangeUnderflow: '{min} அல்லது அதற்குப் பிந்தையதைத் தேர்ந்தெடுக்கவும்.',
  rangeOverflow: '{max} அல்லது அதற்கு முந்தையதைத் தேர்ந்தெடுக்கவும்.',
  tooShort: { one: 'குறைந்தது {min} நாளைத் தேர்ந்தெடுக்கவும்.', other: 'குறைந்தது {min} நாட்களைத் தேர்ந்தெடுக்கவும்.' },
  tooLong: { one: 'அதிகபட்சம் {max} நாளைத் தேர்ந்தெடுக்கவும்.', other: 'அதிகபட்சம் {max} நாட்களைத் தேர்ந்தெடுக்கவும்.' },
  reversed: 'முடிவுத் தேதி தொடக்கத் தேதிக்கு முன் உள்ளது.',
  unavailable: 'இந்த வரம்பில் கிடைக்காத தேதி ஒன்று உள்ளது.',
});

export const timePicker: LocalePack['timePicker'] = /* @__PURE__ */ Object.freeze({
  openTimeList: 'நேரத்தைத் தேர்ந்தெடு',
  clear: 'அழி',
  timeList: 'நேரங்கள்',
  rangeUnderflow: '{min} அல்லது அதற்குப் பிந்தையதைத் தேர்ந்தெடுக்கவும்.',
  rangeOverflow: '{max} அல்லது அதற்கு முந்தையதைத் தேர்ந்தெடுக்கவும்.',
  unavailable: 'இந்த நேரம் கிடைக்கவில்லை.',
  now: 'இப்போது',
  apply: 'பயன்படுத்து',
  cancel: 'ரத்துசெய்',
});

export const timeRangePicker: LocalePack['timeRangePicker'] = /* @__PURE__ */ Object.freeze({
  chooseRange: 'நேரத்தைத் தேர்ந்தெடு',
  startTime: 'தொடக்க நேரம்',
  endTime: 'முடிவு நேரம்',
  apply: 'பயன்படுத்து',
  cancel: 'ரத்துசெய்',
  clear: 'அழி',
  now: 'இப்போது',
  presets: 'முன்னமைவுகள்',
  rangeUnderflow: '{min} அல்லது அதற்குப் பிந்தையதைத் தேர்ந்தெடுக்கவும்.',
  rangeOverflow: '{max} அல்லது அதற்கு முந்தையதைத் தேர்ந்தெடுக்கவும்.',
  unavailable: 'இந்த நேரம் கிடைக்கவில்லை.',
});
