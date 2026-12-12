# Plan - Pre-order items

## 1. Add the pre-order selection route
- Change the eligible **Add pre-order** action on `/booking/next` to open
  `/booking/pre-order`.
- Pass the booking draft and selected table, including an alternative table
  when chosen, into the new route.
- Leave the **Skip pre-order** choice available to continue with an empty
  item list to the review handoff.

## 2. Display the local menu and manage quantities
- Read menu items and their existing photo data from `src/data/menu.ts`.
- Show each dish's photo or placeholder, name, UZS price, and preparation
  time, grouped by its existing category.
- Add a dish at quantity 1. Provide accessible decrement and increment
  controls; remove the item when its quantity reaches zero and provide a
  direct remove action if needed.
- Calculate and display selected item subtotals and the total from the menu
  prices and quantities. Show an empty state and 0 UZS total when no items
  are selected.

## 3. Hand off the draft and selection
- Provide a clear continue action for a non-empty selection and for an empty
  selection.
- Pass the booking draft, assigned table, and selected items (empty list when
  skipped) to `/booking/review`.
- Add only a minimal Phase 9 review placeholder if required to receive and
  confirm the route handoff; do not implement confirmation or persistence.
- Ensure back navigation returns to the pre-order selection with its current
  quantities intact, and back from selection returns to the booking draft.

## 4. Review the Phase 8 result
- Run `npx tsc --noEmit` and `git diff --check`.
- Manually follow add, quantity, removal, subtotal, total, empty selection,
  continue, and back/forward flows on web, Android, and iPhone where
  available.

## Route outline
- Availability, booking draft, and pre-order choice: `/booking/next`.
- Pre-order menu and quantities: `/booking/pre-order`.
- Phase 9 review handoff: `/booking/review` (placeholder only in this phase
  if needed).
