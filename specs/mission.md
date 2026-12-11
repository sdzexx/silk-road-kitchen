# Mission

## Why
Silk Road Kitchen loses money on busy evenings when guests do not arrive for
their bookings, and guests wait too long for dishes that need a long cooking
time. The app gives guests a clear way to reserve a table and choose dishes in
advance, while giving them a booking confirmation they can refer to.

## What the app does
A mobile app where guests browse the menu, check table availability, book a
table, and optionally pre-order dishes. A guest can still book a table less
than two hours ahead, but the app disables pre-ordering for that booking.

## Who it serves
- **Guests** — people dining at Silk Road Kitchen who want to see dishes and
  UZS prices, choose a date, time, and party size, and know whether their table
  is booked.
- **Kitchen staff** — need advance notice of each pre-ordered dish and its
  quantity. The MVP demonstrates this handoff locally on the guest's device;
  it does not deliver orders to staff.
- **Owner and manager** — want fewer missed bookings and a simple, clear app
  that works on Android and iPhone. The MVP supports the guest flow but cannot
  measure restaurant-wide no-shows without a shared backend.

## Scope of the first version (MVP)
- Browse menu items with photos, categories, and prices in UZS.
- View dish details, including preparation time.
- Enter a guest name and phone number, date, time, and party size.
- Check mock table availability by date, time, and seat count.
- Show alternative available times when the requested time has no suitable
  table.
- Confirm a table booking and show a confirmation number.
- Add dishes and quantities to an optional pre-order, and show its itemized
  total in UZS. Pre-ordering is available only when the booking is at least two
  hours away.
- Save bookings and pre-orders on the guest's device and show them in My
  Bookings.
- Cancel a saved booking and mark it cancelled in the app.
- Show a local kitchen handoff demo containing the pre-ordered dishes,
  quantities, and suggested kitchen start time.
- Use large, clear controls and readable text on both Android and iPhone.

## Not in the first version
- Online payment.
- A backend, shared database, or synchronization between guest devices and
  restaurant staff.
- Actual delivery of bookings or pre-orders to the kitchen, staff accounts, or
  a staff dashboard.
- Reservations for takeaway or delivery.
- User accounts, push notifications, reviews, or loyalty points.

## What success looks like
Guests can complete the booking flow, receive a confirmation number, and find
or cancel their bookings later on the same device. Guests can also add an
itemized pre-order when the booking is at least two hours away, and see the
local kitchen handoff details. Dilshod can review this end-to-end guest flow
with the team; measuring fewer no-shows or shorter waits requires a later
version that shares booking data with the restaurant.
