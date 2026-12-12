# Requirements - Booking draft and pre-order eligibility

## Purpose
Carry a table-available booking forward as a draft and let the guest choose
whether to add a pre-order when the booking is at least two hours away.

## Scope

### Included
- Continue the booking flow on the existing `/booking/next` route. Do not add
  another route in this phase.
- Keep the selected booking details and assigned table together as a draft:
  guest name, phone, date, time, party size, and table ID/number.
- Show the draft details on the screen so the guest can check them before
  choosing what to do next.
- Calculate the time from the device-local current time to the selected local
  booking date and time.
- A booking less than two hours away is eligible for a table-only booking but
  is not eligible for pre-ordering. Show a clear explanation of the cutoff
  and disable **Add pre-order**.
- A booking exactly two hours away, or farther in the future, is eligible for
  pre-ordering. **Add pre-order** is enabled in this case.
- Offer three actions: **Add pre-order**, **Skip pre-order**, and **Edit
  booking details**. Add pre-order and Skip pre-order record the guest's choice
  with the draft on `/booking/next`; editing returns to `/booking` with the
  guest's entered details restored.
- Keep the draft and pre-order choice available to the following booking
  phases. Do not implement menu item selection or booking confirmation in this
  phase.
- Recheck eligibility when the guest chooses Add pre-order so a draft that
  crosses the two-hour boundary while open cannot proceed as eligible on a
  stale calculation.
- Use existing Expo Router, React Native, TypeScript, and `StyleSheet` only.
  Add no library, persistence, or remote data source. Keep controls large,
  readable, and usable on web, Android, and iPhone.

### Excluded
- Pre-order menu browsing, quantities, and totals (Phase 8).
- Booking review, persistence, confirmation number, or confirmation screen
  (Phase 9).
- Kitchen handoff, My Bookings, cancellation, or any backend.

## Decisions
- The current roadmap phase is **Phase 7 - Booking draft and pre-order
  eligibility**.
- The draft and choice remain on `/booking/next`; no new route is introduced.
- The draft contains guest name, phone, local date, time, party size, and the
  assigned table.
- The eligibility boundary is inclusive: pre-order is allowed when the
  selected local booking date/time is at least two hours after device-local
  current time. Less than two hours disables pre-order but still permits a
  table-only choice.
- Add pre-order and Skip pre-order record a choice on the draft for later
  phases. They do not start the unimplemented Phase 8 or Phase 9 flows.
- Edit returns to `/booking` with the guest name, phone, date, time, and party
  size restored.
- Validation covers `npx tsc --noEmit`, `git diff --check`, and manual flow
  checks on web, Android, and iPhone where available.

## Context
- Phase 6 is complete. `src/app/booking/next.tsx` receives the guest details
  through Expo Router parameters, determines availability, and keeps a chosen
  alternative table in local state.
- The selected alternative's date, time, and table must be used in the Phase 7
  draft, rather than the original unavailable request.
- The Phase 5 form selects future local dates and times. Its date window is
  today through six days later, and time choices run from 12:00 through 22:00
  in 30-minute steps.
- The UML flow proceeds from a ready table to pre-order, and the wireframe
  shows the table number, date, and time as pre-order context. Pre-order
  selection and confirmation are later roadmap phases.
- The project uses Expo Router and has no route yet for pre-order selection
  or booking confirmation.
