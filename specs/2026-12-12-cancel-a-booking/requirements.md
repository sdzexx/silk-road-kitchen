# Requirements - Cancel a Booking

## Purpose
Let a guest cancel a saved booking from My Bookings, keep a clear record of
the cancellation on this device, and release the assigned table for that date
and time in later availability checks.

## Scope

### Included
- On each confirmed booking in My Bookings, show a **Cancel booking** action.
- Before changing a booking, show a clear confirmation dialog with actions to
  confirm cancellation or keep the booking.
- Allow cancellation of any saved booking whose status is `confirmed`.
- After confirmation, change only that booking's status to `cancelled` in the
  existing AsyncStorage booking container. Preserve its confirmation number,
  customer and table references, booking details, and optional pre-order and
  all pre-order items.
- Do not offer cancellation for a booking already marked `cancelled`.
- Keep cancelled bookings visible in My Bookings with a clear **Cancelled**
  status, and remove the cancel action for them.
- Refresh My Bookings after saving so the status and available actions update
  immediately. Show a readable error if saving fails and leave the booking
  confirmed in the displayed state.
- Include saved bookings in availability checks for both the requested slot
  and alternative slots. A saved booking with status `confirmed` reserves its
  assigned table for its saved date and time; a `cancelled` booking does not.
  Keep the existing bundled mock reservations and their current behavior.
- Use the existing My Bookings flow, AsyncStorage package and helpers, Expo
  Router, React Native components, and `StyleSheet`. The confirmation dialog
  must work on Web, Android, and iPhone. Add no dependency, backend, or remote
  data source.
- Keep controls readable and usable without horizontal overflow on supported
  layouts.

### Excluded
- Deleting cancelled bookings or their customer, table, or pre-order data.
- Editing bookings, restoring a cancelled booking, or cancelling a booking
  from another screen.
- Cancellation deadlines, cancellation reasons, fees, notifications, or
  refunds.
- Synchronizing booking status or availability between devices or with
  restaurant staff.

## Decisions
- A booking is cancellable when its persisted status is `confirmed`; there is
  no additional date or time restriction.
- Cancellation requires an explicit confirmation. Choosing to keep the
  booking closes the dialog without changing saved data.
- Cancellation is a status update, not deletion. Preserve all other saved
  fields and linked pre-order records.
- The existing `status` values `confirmed` and `cancelled` remain the complete
  status model. Do not change the AsyncStorage record format.
- Availability combines the existing mock reservations with saved bookings.
  Only confirmed reservations block a matching table ID, date, and time. This
  applies both to the requested slot and to generated alternatives.
- After cancellation succeeds, My Bookings reflects the saved status. A later
  booking availability check can assign the released table at the same slot.
- Use a platform-compatible, accessible dialog built with existing React
  Native APIs; no new library is needed.

## Context
- Phase 12 in `specs/roadmap.md` covers cancellation, local status persistence,
  and making a cancelled booking's table available.
- `specs/tech-stack.md` defines AsyncStorage as the local booking store and
  allows booking status values `confirmed` and `cancelled`.
- `src/data/bookings.ts` defines saved booking records and the existing
  `loadSavedBookings` and `saveBookingRecord` helpers.
- `src/app/(tabs)/bookings.tsx` already displays both statuses and pre-order
  details, but does not yet offer cancellation.
- `src/data/tables.ts` already treats cancelled mock reservations as
  non-blocking. `src/app/booking/next.tsx` currently passes only the static
  mock reservations to requested-slot and alternative-slot checks; saved
  booking records must be included for cancellation to release a real saved
  table.
- Follow the booking card and guest flow in
  `docs/wireframes/wireframes, user flow.jpg`, the Booking `cancel()` behavior
  in `docs/uml/UML class, sequence diagrams.jpg`, and the persisted model in
  `specs/tech-stack.md`.
