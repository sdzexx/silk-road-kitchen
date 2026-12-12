# Requirements - Review and confirm

## Purpose
Let a guest review the complete booking and optional pre-order, make corrections, and confirm the booking with a confirmation number saved locally.

## Scope

### Included
- Continue the existing booking flow from `/booking/next` and `/booking/pre-order` into `/booking/review` with the booking details, assigned table, and selected items intact.
- Show the guest name and phone, booking date and time, party size, and assigned table on the review view.
- Show each pre-order dish, quantity, item subtotal, and the total in UZS. For an empty or skipped order, show an explicit **No pre-order / table-only** note.
- Provide clear actions to edit booking details and edit pre-order items before confirmation. Preserve the other draft data when either edit path is used.
- Confirm the reviewed booking, generate a unique confirmation number, and save the booking and optional pre-order to AsyncStorage on this device.
- Persist the assigned table and pre-order items and totals with the booking so they remain available after reload and for later phases.
- Show a confirmation view with the confirmation number and a clear next action to My Bookings.
- Use the existing TypeScript model, Expo Router, React Native, `StyleSheet`, and `@react-native-async-storage/async-storage`. Add no dependencies, backend, payment, or remote data source.
- Keep controls large, readable, and usable on Web, Android, and iPhone.

### Excluded
- Kitchen handoff summary (Phase 10), My Bookings list and reload display (Phase 11), and cancellation (Phase 12), except that saved records must be shaped for those later phases.
- Changes to menu, availability rules, or booking eligibility.
- Any server synchronization, staff delivery, or online payment.

## Decisions
- Phase 9 is **Review and confirm**, following Phase 8's pre-order selection.
- The review view is `/booking/review`; add a dedicated confirmation route/view as needed by the existing Expo Router structure.
- The booking record uses the fields in `specs/tech-stack.md`: stable `id`, `confirmationNumber`, `customerId`, `tableId`, date, time, guests, confirmed status, and optional `preOrderId`. Persist the customer, booking, assigned table association, and optional pre-order records together in the local storage format needed by later phases.
- A pre-order stores stable IDs, booking association, item IDs/menu item IDs and quantities, calculated preparation minutes, kitchen start time when available from the existing model, and total UZS. Item subtotals and totals are calculated from the bundled menu data, not trusted from route parameters.
- A table-only booking is valid. It is saved as a confirmed booking with no pre-order and is identified clearly in review.
- Confirmation should not create duplicate saved bookings if the guest returns to or reloads the confirmation view.
- Validation includes `npx tsc --noEmit`, `git diff --check`, and manual checks on Web plus Android and iPhone via Expo Go where available.

## Context
- `/booking` collects guest name, phone, date, time, and party size. `/booking/next` resolves an available table and supports the selected alternative slot/table. `/booking/pre-order` passes selected item IDs and quantities to `/booking/review`.
- `specs/tech-stack.md` defines the Customer, Booking, Table, MenuItem, PreOrder, and OrderItem data and requires confirmed bookings, cancellation state, and pre-orders to be stored with AsyncStorage.
- Phase 8 intentionally left review and confirmation behavior for this phase. Phase 10 onward will consume saved records locally.
