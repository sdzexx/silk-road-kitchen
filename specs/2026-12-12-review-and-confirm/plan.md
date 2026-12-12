# Plan - Review and confirm

## 1. Define the persisted record flow
- Inspect the existing booking routes, Phase 8 review handoff, table/menu data, and current AsyncStorage usage (if any).
- Define the smallest typed local record/container needed to save customer, confirmed booking, assigned table reference, and optional pre-order in a way later phases can load.
- Reuse the `Customer`, `Booking`, `Table`, `PreOrder`, and `OrderItem` fields in `specs/tech-stack.md`; do not add a library.

## 2. Complete the review view
- Read and validate the route handoff from `/booking/next` and `/booking/pre-order`.
- Display guest contact details, date/time, party size, and assigned table.
- Display each selected dish with quantity and calculated item subtotal, then the calculated UZS total. When the item list is empty, show **No pre-order / table-only**.
- Add clearly labeled edit actions: booking details returns to `/booking` with its data restored; pre-order editing returns to `/booking/pre-order` with booking, selected table, and quantities preserved. Recalculate availability if booking details are changed through the existing flow.

## 3. Confirm and persist
- Add a confirm action that validates the complete draft and assigned table before saving.
- Generate stable IDs and a unique confirmation number; save the customer, confirmed booking, table reference, and optional pre-order/items to AsyncStorage.
- Calculate the pre-order total and preparation duration from the current bundled menu data. Do not create a pre-order record for an empty selection.
- Guard against repeat confirmation so a reload or repeated action does not create duplicate bookings.

## 4. Show confirmation
- Present a dedicated confirmation view with the confirmation number and a button/action to My Bookings.
- Ensure the saved records remain in storage after reload; My Bookings display is outside Phase 9.

## 5. Review the Phase 9 result
- Run `npx tsc --noEmit` and `git diff --check`.
- Manually check the review, edit/back paths, confirmation number, local persistence across Web reload, and available Expo Go platforms.

## Route outline
- Booking details: `/booking`.
- Availability and pre-order choice: `/booking/next`.
- Pre-order selection: `/booking/pre-order`.
- Review: `/booking/review`.
- Confirmation: a dedicated route/view in the booking flow.
