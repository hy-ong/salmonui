---
"@salmonui/calendars": patch
"@salmonui/locales": patch
---

DateRangePicker: with `allowEmpty`, a single click in the popup chooses an open-ended range (Apply commits it; with `confirm={false}` closing the popup does), so "from" or "until" ranges no longer need typing.

The calendar announces that single day as the end date when it ends the range (new `calendar.rangeEndSelected` locale key, translated in every locale), and picker popups dismissed by Escape or Tab report `source: 'keyboard'` instead of `'pointer'`.
