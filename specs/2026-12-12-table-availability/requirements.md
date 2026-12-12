# Requirements — Table availability

## Purpose
Check whether the guest's requested date, time, and party size can be served
by a suitable table, and let the guest choose a nearby alternative when it
cannot.

## Scope

### Included
- Continue from the validated booking draft passed by Phase 5 to
  `/booking/next`. Keep availability results and alternative selection on
  this route; do not add another intermediate route.
- Add bundled TypeScript mock table data. Each table has a stable string ID,
  table number, and seat count.
- Find the first available table, in mock-data order, with seats greater than
  or equal to the requested guest count. Follow the UML sequence's
  `findFreeTable(date, time, guests)` and `isFree(date, time)` steps.
- A confirmed booking reserves its assigned table for its date and time. A
  cancelled booking does not reserve a table. Availability checks use the
  booking status and table assignment when evaluating reservations.
- When a suitable table is found, show that the requested date and time are
  available and show the assigned table number. Keep the booking draft and
  assigned table together for the following booking phase.
- When the requested slot has no suitable table, scan selectable slots in the
  same seven-day window used by Phase 5 (device-local today and the following
  six days). Use the Phase 5 time slots, 12:00 through 22:00 in 30-minute
  steps, and omit past slots for today.
- Show up to three nearest available alternative date/time slots. Rank by
  absolute time distance from the requested slot; break equal-distance ties
  by earlier date and time. Each alternative must have a suitable table and
  show its assigned table number. Selecting one updates the draft's date,
  time, and table and continues in the booking flow.
- Provide a way to return to `/booking` and edit the original details. Keep
  the entered name, phone, date, time, and party size when returning.
- If no suitable table exists for any selectable slot in the seven-day
  window, explain that there are no available times and offer the return-to-
  edit action.
- Use existing Expo Router, React Native, TypeScript, and `StyleSheet` only.
  Add no library or remote data source. Keep controls large, readable, and
  usable on web, Android, and iPhone.

### Excluded
- Persisting bookings, assigning confirmation numbers, or implementing
  cancellation UI. Those belong to later roadmap phases; this phase's
  availability logic must nevertheless treat cancelled reservations as
  non-blocking and confirmed reservations as blocking.
- Pre-order eligibility, pre-order items, booking confirmation, or kitchen
  handoff.
- Backend, accounts, staff access, or shared availability across devices.

## Decisions
- The current roadmap phase is **Phase 6 — Table availability**.
- The existing `/booking/next` continuation route hosts both the availability
  result and alternative-slot selection.
- The booking window is seven local calendar dates, today through today + 6,
  matching Phase 5. Available times are 12:00–22:00 at 30-minute intervals;
  past times today are excluded.
- Alternatives are the up to three available slots with the smallest
  absolute time difference from the requested slot. Equal-distance results
  are ordered earlier first.
- Automatically assign the first free table in mock-data order with enough
  seats. No table picker is shown.
- Confirmed reservations block their assigned table at their date and time;
  cancelled reservations do not.
- Returning to edit restores all Phase 5 booking details.
- Validation covers `npx tsc --noEmit`, `git diff --check`, and manual UI/flow
  checks on web, plus Android and iPhone where available.

## Context
- Phase 5 is implemented in `src/app/booking.tsx` and passes name, normalized
  phone, local date, time, and guest count as route parameters to
  `src/app/booking/next.tsx`.
- The Phase 5 date controls already cover seven days, and its time controls
  use 30-minute slots from 12:00 through 22:00.
- The roadmap requires mock tables, a fitting free table, alternatives when
  none fits, and confirmed/cancelled reservation behavior.
- The UML sequence shows the guest choosing a slot, the booking service
  calling `findFreeTable`, checking each table with `isFree`, and either
  showing a table or suggesting alternative times.
