# Requirements - Local Kitchen Handoff Demo

## Purpose
Show the guest a local summary of the dishes and timing from a saved pre-order
after confirming a booking. The summary demonstrates the kitchen handoff data
without sending it to restaurant staff.

## Scope

### Included
- On the booking confirmation screen, show a handoff summary when the saved
  booking has a pre-order.
- For each pre-ordered dish, show its bundled menu name and ordered quantity.
- Show the booking date and time.
- Show the suggested kitchen start date and time from the saved pre-order's
  `kitchenStartTime` value.
- Format the suggested start time so a day change is clear when preparation
  starts on a different calendar date from the booking.
- For a booking without a pre-order, show **No pre-order for this booking**.
- Keep the handoff summary on the guest's device and make clear it is a local
  demo, not a message delivered to restaurant staff.
- Keep the confirmation screen readable on Web, Android, and iPhone, with no
  horizontal overflow.
- Use the existing Expo Router, React Native `StyleSheet`, AsyncStorage saved
  booking helpers, and bundled menu data. Add no dependencies, backend, or
  remote data.

### Excluded
- Sending pre-orders or booking details to a kitchen, staff account, or server.
- Adding a staff dashboard, order status, or staff acknowledgement.
- Changing the saved booking or pre-order data format.
- Recalculating or replacing the saved `kitchenStartTime` when displaying the
  confirmation.
- Changing pre-order selection, pricing, or booking confirmation behavior.

## Decisions
- Load the saved booking identified by the existing `bookingId` route parameter
  and resolve its optional pre-order from the saved booking container.
- Resolve each order item's dish name from the bundled menu data using its
  `menuItemId`; show the saved quantity.
- Use the saved pre-order's `kitchenStartTime` as the displayed suggested
  kitchen start time. Do not calculate a second value on the confirmation
  screen.
- Display the booking's saved date and time alongside the handoff details.
- Format the saved kitchen start timestamp in device-local date and time, and
  include its date so a midnight date change is visible.
- A table-only booking displays **No pre-order for this booking** in the
  handoff section.
- The handoff is a local demonstration for the guest and team review. The UI
  must not imply that the kitchen received the information.

## Context
- Phase 11 in `specs/roadmap.md` calls for a local handoff summary in the
  confirmation flow, including dish, quantity, and suggested kitchen start
  time.
- `specs/tech-stack.md` defines `PreOrder.kitchenStartTime` as a suggested
  start based on the booking time and preparation duration.
- `src/data/bookings.ts` defines the saved booking and pre-order records and
  provides `loadSavedBookings`.
- `src/app/booking/review.tsx` saves the pre-order's `kitchenStartTime` as an
  ISO timestamp, with `prepMinutes` set to the longest preparation time among
  the selected dishes.
- `src/app/booking/confirmation.tsx` already loads the saved booking by
  `bookingId` and is the confirmation screen to extend.
