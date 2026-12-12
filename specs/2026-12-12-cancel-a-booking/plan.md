# Plan - Cancel a Booking

## 1. Reuse the saved booking model
- Inspect and reuse `SavedBooking`, `SavedBookingContainer`, and
  `loadSavedBookings` from `src/data/bookings.ts`.
- Add a small persistence helper that changes the status of one matching
  confirmed booking to `cancelled` and writes the existing container back to
  AsyncStorage.
- Preserve all other booking fields and all related customer, table, and
  pre-order records. Handle a missing ID or already-cancelled record without
  changing unrelated records.

## 2. Add the cancellation confirmation to My Bookings
- Update `src/app/(tabs)/bookings.tsx` to show **Cancel booking** only for
  confirmed bookings.
- Present an accessible confirmation dialog with explicit cancel and keep
  choices. Closing or keeping the booking must not write to storage.
- On confirmation, call the persistence helper. On success, refresh the saved
  container so the card shows **Cancelled** and no longer offers the action.
- If the write fails, retain the confirmed state and show a clear error that
  the guest can understand.
- Keep the existing booking and pre-order details visible for cancelled
  bookings.

## 3. Use saved bookings in availability checks
- Reuse the existing reservation input shape and `findFreeTable` and
  `findAlternativeSlots` helpers in `src/data/tables.ts`.
- In `src/app/booking/next.tsx`, load saved bookings and combine their table,
  date, time, and status with the existing mock reservations before checking
  the requested slot and alternatives.
- Treat only confirmed saved bookings as blocking. Recompute the result when
  saved data has loaded, and keep loading or error states understandable so
  the flow does not claim an unverified table is available.
- Keep the current table-size rules, alternative ordering, routes, booking
  draft, and pre-order eligibility behavior.

## 4. Review the Phase 12 result
- Run `npx tsc --noEmit` and `git diff --check`.
- Manually confirm cancellation, persistence, retained pre-order details,
  availability release, and the existing confirmed-booking blocking behavior
  on Web and Android/iPhone with Expo Go where available.
- Do not add dependencies or change the saved record schema.

## Route outline
- My Bookings tab: `src/app/(tabs)/bookings.tsx` at `/(tabs)/bookings`.
- Booking availability: `src/app/booking/next.tsx` at `/booking/next`.
- Saved booking types and persistence: `src/data/bookings.ts`.
- Mock tables and availability helpers: `src/data/tables.ts`.
