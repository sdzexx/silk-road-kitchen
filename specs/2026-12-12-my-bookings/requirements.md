# Requirements - My Bookings

## Purpose
Let guests find the bookings and optional pre-orders saved on this device,
including after closing and reopening the app.

## Scope

### Included
- Load saved customers, bookings, tables, pre-orders, and their order items from
  the existing AsyncStorage booking container.
- Show each booking's confirmation number, date, time, party size, status,
  guest name and phone, and assigned table number.
- For bookings with a pre-order, show each dish name and quantity and the total
  in UZS. Resolve dish names and prices from the bundled menu data and saved
  menu item IDs.
- Show confirmed bookings before cancelled bookings. Within each status group,
  sort by newest booking date and time first.
- Use clear **Confirmed** and **Cancelled** status labels or badges.
- When there are no saved bookings, show a friendly empty state and a **Book a
  Table** action that opens the existing booking flow.
- Keep the screen readable and usable on Web, Android, and iPhone, without
  horizontal overflow.
- From booking confirmation, **Go to My Bookings** replaces the confirmation
  route with the My Bookings tab. Use the tab route supported by the existing
  Expo Router tab navigator and verify it works across supported platforms.
- Use the existing Expo Router, React Native `StyleSheet`, saved booking
  helpers, and bundled menu data. Add no dependencies, backend, or remote data.

### Excluded
- Creating or editing bookings.
- Cancelling bookings; cancellation actions belong to Phase 12.
- Kitchen handoff summary; that remains in Phase 11.
- Synchronizing saved records between devices or with restaurant staff.

## Decisions
- The My Bookings tab route is `/(tabs)/bookings` for explicit navigation; the
  tab navigator also exposes `/bookings` on Web. Confirmation navigation must
  replace the confirmation route so Back does not return to a stale receipt.
- A booking is active when its status is `confirmed`; saved `cancelled`
  bookings remain visible with their cancelled status.
- The existing storage container is the source of truth. Join each booking to
  its customer and table by ID, then to its optional pre-order and order items.
  Resolve menu item names from the bundled menu data.
- Display the persisted pre-order total in UZS. A booking with no pre-order
  does not show a pre-order total or item list.
- This phase only reads existing records and must not change their stored
  format or status.

## Context
- The roadmap lists My Bookings as Phase 10 and cancellation as Phase 12.
- `specs/tech-stack.md` defines local AsyncStorage persistence and the Customer,
  Booking, Table, PreOrder, and OrderItem relationships.
- `src/data/bookings.ts` provides `loadSavedBookings` and the persisted record
  types; `src/data/menu.ts` provides bundled dish data.
- The wireframe shows active and recent booking cards and a My Bookings tab.
