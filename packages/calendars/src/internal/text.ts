// Message formatting of the calendars `localeText` (its own module, so the
// fields and the calendar import it without the picker shell: the shell stays
// in the chunk of the parts that render it).

/** A `localeText` message (a `{param}` template or plural forms) and its formatter: the shared date module's. */
export { formatMessage as formatText, type LocaleMessage as PickerMessage } from '@salmonui/core/internal/dates/index';
