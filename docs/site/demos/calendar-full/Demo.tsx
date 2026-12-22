'use client';

import { Calendar } from '@salmonui/calendars/calendar';
import { Button } from '@salmonui/buttons/button';

const EVENTS: Readonly<Record<string, string>> = {
  '2026-11-05': 'Payroll',
  '2026-11-12': 'Design review',
  '2026-11-23': 'Release',
};

/** A month that fills the container, with content in day and month cells and a custom header. */
export default function CalendarFullDemo() {
  return (
    <Calendar
      aria-label="Team calendar"
      locale="en-US"
      layout="full"
      defaultValue="2026-11-23"
      renderDay={({ date, text }) => (
        <>
          <div>{text}</div>
          {EVENTS[String(date)]}
        </>
      )}
      renderCell={({ date, text, view }) => {
        const count = view === 'year' ? Object.keys(EVENTS).filter((day) => day.startsWith(String(date).slice(0, 7))).length : 0;
        return (
          <>
            <div>{text}</div>
            {count ? `${count} events` : null}
          </>
        );
      }}
      renderHeader={({ text, view, setView, previous, next, previousDisabled, nextDisabled }) => (
        <>
          <strong>{text}</strong>
          <span>
            <Button variant="outline" type="button" onClick={() => setView(view === 'month' ? 'year' : 'month')}>
              {view === 'month' ? 'Year' : 'Month'}
            </Button>{' '}
            <Button variant="outline" type="button" disabled={previousDisabled} onClick={previous}>
              Previous
            </Button>{' '}
            <Button variant="outline" type="button" disabled={nextDisabled} onClick={next}>
              Next
            </Button>
          </span>
        </>
      )}
    />
  );
}
