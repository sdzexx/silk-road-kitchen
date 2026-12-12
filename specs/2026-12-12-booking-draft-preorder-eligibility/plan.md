# Plan - Booking draft and pre-order eligibility

## 1. Carry the selected table booking as a draft
- Update the `/booking/next` flow to keep guest details, selected date/time,
  party size, and assigned table together.
- When an alternative was selected in Phase 6, use its date, time, and table
  in the draft.
- Keep the draft on the same route and preserve it while the guest makes a
  pre-order choice.

## 2. Show the draft and determine eligibility
- Display guest name, phone, date, time, party size, and table number in a
  readable summary.
- Compare the selected local booking date/time with device-local current time.
- Enable pre-order at exactly two hours and beyond; disable it below two hours
  and explain that the guest can still continue with a table-only booking.
- Recheck the cutoff when Add pre-order is pressed.

## 3. Record a choice or return to edit
- Add **Add pre-order** and **Skip pre-order** actions that record the choice
  with the draft on the current screen for later phases.
- Keep Add pre-order disabled when the selected booking is less than two hours
  away.
- Add **Edit booking details**, returning to `/booking` with name, phone,
  date, time, and party size restored.
- Do not implement menu selection, confirmation, persistence, or a new route.

## 4. Review the Phase 7 result
- Run `npx tsc --noEmit` and `git diff --check`.
- Follow the eligible, under-two-hour, exact-boundary, edit, and choice flows
  on web, Android, and iPhone where available.

## Route outline
- Booking details: `src/app/booking.tsx` (`/booking`).
- Availability result, draft summary, and pre-order choice:
  `src/app/booking/next.tsx` (`/booking/next`).
- The following Phase 8 and Phase 9 routes are outside this phase.
