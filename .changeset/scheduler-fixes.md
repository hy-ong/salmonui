---
'@salmonui/scheduler': patch
---

Scheduler fixes.

- Series: an edit of the title only keeps exceptions and edited occurrences, "This and following" keeps the right count, and drags across a daylight saving change keep the duration.
- A date-only event gets a time once it is timed. Events outside the visible hours no longer show as thin bars.
- Views can override `dateFormat`, `moreIndicator` and the month and day header renderers. Ids that contain `@` work, and re-renders keep the user's event selection.
- The editor keeps cleared default values and reads all-day dates in the Scheduler's zone. Tooltips are no longer clipped or doubled. A rejected remote write undoes only its own rows.
- RecurrenceEditor: number fields can be cleared while typing, and a yearly rule keeps its month.
