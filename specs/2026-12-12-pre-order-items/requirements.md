# Requirements - Pre-order items

## Purpose
Let a guest with an eligible booking choose dishes and quantities for an
optional pre-order before reviewing the booking.

## Scope

### Included
- Open a dedicated pre-order screen when the guest taps **Add pre-order** on
  `/booking/next`. Use `/booking/pre-order` for the selection screen.
- Keep the booking draft and assigned table with the guest's selection.
- Browse the existing local menu data in `src/data/menu.ts`. Show each dish's
  photo or placeholder, name, UZS price, and preparation time.
- Let the guest add a dish with quantity 1, increment or decrement its
  quantity, and remove it or set its quantity to zero. Do not keep zero
  quantity items in the selected order.
- Show each selected dish's quantity and subtotal, and the overall pre-order
  total in UZS. Calculate subtotals and total from menu prices and quantities.
- Let the guest continue with selected dishes or continue without a pre-order.
- Pass the booking draft, assigned table, and selected pre-order items (or an
  empty list when skipped) forward to the Phase 9 review route, such as
  `/booking/review`.
- Keep the pre-order and handoff data local to the app flow. Use existing Expo
  Router, React Native, TypeScript, and `StyleSheet`; add no library,
  persistence, server, or remote data source.
- Keep controls large, readable, and usable on web, Android, and iPhone.

### Excluded
- Booking confirmation, confirmation number, and persistence (Phase 9).
- Kitchen handoff (Phase 10), My Bookings (Phase 11), cancellation (Phase 12),
  and any backend.
- Changes to menu content or menu browsing outside the booking flow.

## Decisions
- Phase 8 is **Pre-order items** and follows Phase 7's booking draft and
  eligibility choice.
- **Add pre-order** opens a dedicated selection screen in the booking flow.
- Use the bundled local menu data at `src/data/menu.ts`; display photo or
  placeholder, name, UZS price, and preparation time.
- A newly added item starts at quantity 1. Quantity controls increment and
  decrement; removing an item or decrementing to zero removes it from the
  selected items.
- Subtotals equal `priceUzs * quantity`; total equals the sum of selected
  item subtotals. An empty selection has total 0 UZS and is valid.
- The guest can continue with or without items. The latter sends an empty
  item list to review.
- Pass the booking draft, selected table, and item selection to the Phase 9
  review route. Phase 8 may provide a minimal review-route placeholder only
  to receive the handoff; review and confirmation behavior are Phase 9.
- Validation includes `npx tsc --noEmit`, `git diff --check`, and manual
  booking-flow checks on web, Android, and iPhone where available.

## Context
- Phase 7 uses `/booking/next`, where an eligible guest selects **Add
  pre-order** or **Skip pre-order**. The assigned table may be an alternative
  table selected on that screen, so the selected draft and table must flow
  forward intact.
- `src/data/menu.ts` exports `menuItems`, `menuCategories`, and the `MenuItem`
  and `MenuPhoto` types. Items include stable IDs, categories, UZS prices,
  preparation minutes, and either bundled image or placeholder photo data.
- `specs/tech-stack.md` defines `OrderItem` as an ID, menu item ID, and
  quantity, and calculates its subtotal from the menu item's price.
- The wireframe shows a pre-order screen with booking context, selected items,
  quantities, and a total. The UML shows adding dishes and updating the
  pre-order total before confirmation.
