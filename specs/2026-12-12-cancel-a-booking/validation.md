# Validation - Cancel a Booking

The phase is ready to mark complete when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and check Web; also check Android
  and iPhone with Expo Go where available.
- [ ] Open My Bookings with a confirmed booking. Confirm **Cancel booking** is
  available and the booking details and optional pre-order are visible.
- [ ] Select **Cancel booking**. Confirm a dialog offers cancellation and a
  way to keep the booking. Choose to keep it and confirm its saved status and
  available actions remain unchanged.
- [ ] Confirm cancellation. Confirm the card remains in My Bookings with
  **Cancelled** status, the cancel action is gone, and its pre-order dishes,
  quantities, and total remain visible when present.
- [ ] Close and reopen the app. Confirm the cancelled status and pre-order
  details remain saved.
- [ ] In a new booking flow, request the cancelled booking's same table, date,
  and time with a party size that fits. Confirm that table is available.
- [ ] Confirm a different saved booking with status `confirmed` still blocks
  its table at its date and time, and that alternatives use the same combined
  saved and mock reservation data.
- [ ] Confirm a cancelled booking cannot be cancelled a second time and that
  keeping a booking never changes its status.
- [ ] Confirm the dialog, booking cards, and errors remain readable without
  horizontal overflow on supported layouts.
- [ ] Confirm no pre-order data is deleted, no AsyncStorage schema change is
  introduced, and no dependency, backend, or remote data source is added.

## Merge readiness
- [ ] Review the diff to confirm the change is limited to cancellation,
  local status persistence, and saved-booking availability checks.
- [ ] Confirm cancelled bookings remain visible and their table is released;
  confirm active bookings continue to reserve their assigned table.
