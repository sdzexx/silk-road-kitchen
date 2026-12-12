# Plan - My Bookings

## 1. Inspect existing data and routes
- Reuse the saved booking types and `loadSavedBookings` in
  `src/data/bookings.ts` and bundled menu data in `src/data/menu.ts`.
- Confirm the Expo Router tab routes for Web and native from the existing tab
  layouts. Keep confirmation's **Go to My Bookings** action pointed at the
  bookings tab and use `router.replace`.

## 2. Build the saved booking view
- Replace the My Bookings placeholder with a screen that loads the saved
  container when it opens.
- Join bookings to customers, tables, optional pre-orders, and menu items by
  their saved IDs.
- Sort confirmed bookings first and cancelled bookings after them. Sort each
  group by date and time descending.
- Render readable booking cards with contact details, table number, status,
  confirmation number, date, time, party size, and optional itemized pre-order
  details with its UZS total.
- Render a friendly empty state with a **Book a Table** action to `/booking`.

## 3. Confirm navigation and platform behavior
- Ensure the confirmation button replaces the current route with the My
  Bookings tab route supported by the app's navigators.
- Check the empty and populated states, card layout, CTA, and confirmation
  navigation on Web and available Android/iPhone Expo Go devices.
- Do not add cancellation behavior or change the persisted data model.

## 4. Review the Phase 10 result
- Run `npx tsc --noEmit` and `git diff --check`.
- Manually confirm saved data is still displayed after restarting or reopening
  the app on Web and available Expo Go platforms.

## Route outline
- My Bookings tab: `/(tabs)/bookings` (Web tab href: `/bookings`).
- Booking flow from the empty state: `/booking`.
- Confirmation action: replace the confirmation route with the My Bookings tab.
