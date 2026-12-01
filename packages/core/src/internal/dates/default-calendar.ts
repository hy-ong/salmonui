// The default calendar of a locale. A module of its own: bundlers split
// chunks by file, and the initial JS of the pickers, the Scheduler and the
// Gantt needs this without the calendar systems of `calendars.ts`.

/** `override`, else the `-u-ca-` extension of `locale`, else `'gregory'`. */
export function resolveCalendar(locale: string, override?: string): string {
  if (override) return override;
  try {
    return new Intl.Locale(locale).calendar ?? 'gregory';
  } catch {
    return 'gregory';
  }
}

/**
 * `locale` with `-u-ca-gregory` when it names no calendar and `Intl` would default to another one (`th`, `fa`): every
 * formatter of the returned locale then agrees with `resolveCalendar`. A `calendar` option still wins.
 */
export function pinCalendar(locale: string): string {
  try {
    const l = new Intl.Locale(locale);
    return l.calendar || new Intl.DateTimeFormat(locale).resolvedOptions().calendar === 'gregory' ? locale : new Intl.Locale(locale, { calendar: 'gregory' }).toString();
  } catch {
    return locale;
  }
}
