# Validation - My Bookings

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and check Web; also check Android and
  iPhone with Expo Go where available.
- [ ] Open My Bookings with no saved records. Confirm the friendly empty state
  appears and **Book a Table** opens the booking flow.
- [ ] Save multiple bookings, including a pre-order and a table-only booking;
  confirm every card shows confirmation number, date, time, party size, guest
  name and phone, assigned table number, and the correct status.
- [ ] Confirm pre-order cards show the correct bundled dish names, quantities,
  and persisted total in UZS; table-only cards show no pre-order item list.
- [ ] Confirm confirmed bookings appear before cancelled bookings, and both
  groups sort by newest date and time first.
- [ ] Close and reopen the app on Web and available Android/iPhone Expo Go
  devices. Confirm the saved bookings and pre-order details remain visible.
- [ ] From the confirmation screen, select **Go to My Bookings**. Confirm the
  My Bookings tab opens on Web and available Android/iPhone Expo Go devices,
  and Back does not return to the confirmation route.
- [ ] Confirm the screen has no horizontal overflow and remains readable on
  supported layouts.
- [ ] Confirm no dependency, storage format change, cancellation action,
  backend, or remote data source was added.

## Merge readiness
- [ ] Review the diff to confirm Phase 10 covers displaying locally saved
  bookings and the confirmation-to-tab navigation only.
- [ ] Confirm records are read through the existing saved data model and match
  `specs/tech-stack.md` and the design docs.
