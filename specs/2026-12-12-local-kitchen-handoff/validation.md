# Validation - Local Kitchen Handoff Demo

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and check Web; also check Android
  and iPhone with Expo Go where available.
- [ ] Confirm a booking with a multi-dish pre-order. Confirm the confirmation
  screen shows every dish name and quantity, the booking date and time, and
  the suggested kitchen start date and time.
- [ ] For the multi-dish pre-order, confirm the saved `kitchenStartTime`
  corresponds to the longest preparation time among its dishes.
- [ ] Confirm the time shown comes from the saved pre-order's
  `kitchenStartTime` value and is not recalculated by the confirmation screen.
- [ ] Confirm a booking near midnight displays the kitchen start date and time
  clearly when the suggested start crosses into the previous calendar day.
- [ ] Confirm a table-only booking shows **No pre-order for this booking** and
  does not show dish rows or a kitchen start time.
- [ ] Confirm the handoff is identified as a local demo and does not imply
  delivery to restaurant staff.
- [ ] Confirm the confirmation number and **Go to My Bookings** action still
  work as before.
- [ ] Confirm the screen remains readable without horizontal overflow on
  supported layouts.
- [ ] Confirm no dependency, storage format change, backend, or remote data
  source was added.

## Merge readiness
- [ ] Review the diff to confirm Phase 11 adds only the local handoff summary
  to the confirmation flow.
- [ ] Confirm the summary uses the saved booking and pre-order data, and
  matches `specs/tech-stack.md` and the design documents.
