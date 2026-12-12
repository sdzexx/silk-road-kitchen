# Roadmap

Build one small, reviewable slice at a time, in this order. Each phase should
have its own git branch. Before coding a phase, create
`specs/YYYY-MM-DD-feature-name/plan.md`, `requirements.md`, and
`validation.md`, and get approval for those three files. Follow the screens in
`docs/wireframes/wireframes, user flow.jpg` and the booking and pre-order
messages in `docs/uml/UML class, sequence diagrams.jpg`.

## Phase 1 — App shell and navigation
- [x] Remove the Expo template example screens and keep the project startable.
- [x] Add the Home, Menu, and My Bookings tabs.
- [x] Check each tab opens its own screen on Android and iPhone layouts.

## Phase 2 — Home screen
- [x] Show Silk Road Kitchen, a bundled restaurant photo, and the stated
  opening information.
- [x] Add clear “Book a table” and “View menu” buttons.
- [x] Check each button opens the expected flow or tab.

## Phase 3 — Menu list
- [x] Add TypeScript mock menu data with stable IDs, categories, UZS prices,
  preparation minutes, and bundled photos.
- [x] Show menu items grouped by category with photos, names, and UZS prices.
- [x] Check the menu loads from local data without a network connection.

## Phase 4 — Dish details
- [x] Open a dish details screen from a menu item.
- [x] Show its photo, name, price in UZS, and preparation time.
- [x] Return to the menu without losing the selected tab.

## Phase 5 — Booking details
- [x] Add a booking form for guest name, phone, date, time, and party size.
- [x] Use large, readable form controls and clear required-field messages.
- [x] Check the guest can proceed only when the details are valid.

## Phase 6 — Table availability
- [x] Add TypeScript mock table data with IDs, table numbers, and seat counts.
- [x] Find a table that fits the party and is free for the requested date and
  time, following the sequence diagram's `findFreeTable` and `isFree` steps.
- [x] If no table fits, show available alternative times and let the guest
  choose one or return to edit the request.
- [x] Check that a cancelled booking does not block its table and a confirmed
  booking does.

## Phase 7 — Booking draft and pre-order eligibility
- [x] Keep the selected booking details and table together as a draft while
  the guest chooses whether to pre-order.
- [x] Allow a table booking at any selectable time, including times less than
  two hours away.
- [x] Disable pre-ordering and explain the two-hour cutoff when the booking is
  less than two hours away.

## Phase 8 - Pre-order items
- [x] Let an eligible guest browse the menu, add dishes, and change quantities.
- [x] Show each selected dish, quantity, item subtotal, and the total in UZS.
- [x] Allow the guest to continue with no pre-order.

## Phase 9 — Review and confirm
- [x] Show the date, time, party size, table, guest contact details, and any
  itemized pre-order for review.
- [x] Let the guest go back to correct booking details or quantities.
- [x] On confirmation, save the booking and optional pre-order locally with
  AsyncStorage and assign a confirmation number.
- [x] Show a confirmation screen with the number and a button to My Bookings.

## Phase 10 — My Bookings
- [x] Load bookings saved on this device from AsyncStorage.
- [x] Show active and cancelled bookings with confirmation number, date, time,
  party size, and pre-order details where present.
- [x] Check bookings remain visible after closing and reopening the app.

## Phase 11 — Local kitchen handoff demo
- [x] Build a local handoff summary from the saved pre-order, with each dish,
  quantity, and suggested kitchen start time.
- [x] Show the summary in the confirmation flow so the team can review the
  sequence diagram's kitchen handoff data.
- [x] Keep it local to the guest's device; do not present it as delivered to
  restaurant staff.

## Phase 12 — Cancel a booking
- [ ] Add a cancel action for an active booking and a clear cancellation
  confirmation step.
- [ ] Save the cancelled status locally and update My Bookings.
- [ ] Make the cancelled booking's table available in the mock availability
  check.

## Later, after the MVP
- [ ] Add a backend and shared booking store so restaurant staff can receive
  bookings and per-dish pre-orders.
- [ ] Consider online payment, reviews, loyalty points, and takeaway or
  delivery orders after their requirements are agreed.
