# Plan — Table availability

## 1. Add mock table and reservation types
- Add a small TypeScript table data module with stable IDs, table numbers, and
  seat counts.
- Define the reservation information the availability check needs: date,
  time, table ID, and `confirmed` or `cancelled` status. Keep this input
  separable from persistence so later phases can supply saved bookings.
- Add local mock reservation data only if needed to exercise occupied and
  free slots in the flow; keep confirmed and cancelled cases explicit.

## 2. Implement availability lookup
- Add a simple availability helper that checks tables in data order, rejects
  tables too small for the party, and rejects tables reserved by confirmed
  bookings at the requested date and time.
- Treat cancelled reservations as non-blocking.
- Add an alternative-slot helper that checks the Phase 5 seven-day date
  window and time slots, excludes past slots today, and returns at most the
  three available slots nearest to the request. Resolve equal distances by
  earlier date/time.
- Keep the helpers small and typed; do not add a dependency or persistence in
  this phase.

## 3. Replace the continuation placeholder
- Update `src/app/booking/next.tsx` to read and display the Phase 5 draft and
  invoke the availability helpers.
- For an available request, show the selected date, time, party size, and
  automatically assigned table number.
- For an unavailable request, show up to three alternative date/time choices
  and the table assigned for each. Selecting an alternative updates the
  booking draft and selected table on the same route.
- When the seven-day window has no suitable slot, show a clear empty state.
- Keep an edit action that returns to `/booking` with all entered details
  restored. Handle missing or invalid route parameters with a clear path back
  to the form.
- Keep this phase limited to availability and the draft; later phases handle
  pre-order eligibility, review, persistence, and confirmation.

## 4. Review the Phase 6 result
- Run the TypeScript and whitespace checks listed in `validation.md`.
- Follow the manual availability, alternatives, edit, and reservation-status
  checks on web, Android, and iPhone where available.

## Route outline
- Booking details: `src/app/booking.tsx` (`/booking`), implemented in Phase 5.
- Availability result and alternatives: `src/app/booking/next.tsx`
  (`/booking/next`).
- Table and availability helpers: a small module under `src/data/` or
  `src/services/`, following the existing project structure.
