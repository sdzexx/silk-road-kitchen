# Plan - Local Kitchen Handoff Demo

## 1. Inspect and reuse saved records
- Reuse `loadSavedBookings` and the existing saved booking and pre-order types
  in `src/data/bookings.ts`.
- Reuse bundled menu items in `src/data/menu.ts` to resolve dish names from
  each saved order item's `menuItemId`.
- Keep the AsyncStorage schema and booking confirmation flow unchanged.

## 2. Build the confirmation handoff summary
- Extend `src/app/booking/confirmation.tsx` to load the booking, its optional
  pre-order, and its order items from the saved container using the existing
  `bookingId` parameter.
- For a pre-order, show each dish name and quantity, the booking date/time, and
  the suggested kitchen start date/time from the saved `kitchenStartTime`.
- Format the saved timestamp in device-local date and time. Include the date so
  a kitchen start on the previous calendar day is shown clearly.
- For a table-only booking, show **No pre-order for this booking**.
- Label the handoff as a local demo and state that it has not been sent to
  restaurant staff.
- Keep the confirmation number and existing **Go to My Bookings** action.
- Use existing React Native components and `StyleSheet`; do not add a library.

## 3. Handle loading and missing data
- Preserve a clear loading state while saved booking data is being read.
- If the booking cannot be found, retain a readable confirmation screen state
  and avoid rendering an incorrect handoff summary.
- If a saved order item no longer matches bundled menu data, use a clear
  fallback dish label while still showing its saved quantity.

## 4. Review the Phase 11 result
- Run `npx tsc --noEmit` and `git diff --check`.
- Manually check the required scenarios on Web and Android and iPhone with Expo
  Go where available, as listed in `validation.md`.

## Route outline
- Confirmation screen: `/booking/confirmation?bookingId=...`.
- Existing confirmation navigation remains pointed at `/(tabs)/bookings`.
