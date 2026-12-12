# Validation - Review and confirm

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and check Web. Also check Android and iPhone with Expo Go where available.
- [ ] Complete an eligible booking with guest contact details and an available table; confirm the review view shows all booking details and the assigned table.
- [ ] Add multiple pre-order items and confirm each dish, quantity, item subtotal, and the total in UZS are correct.
- [ ] Skip the pre-order or continue with an empty selection; confirm review explicitly shows **No pre-order / table-only**.
- [ ] Use **Edit booking details** and confirm the booking form is prefilled; return through availability and confirm the draft and selected table state are handled correctly.
- [ ] Use **Edit pre-order** and confirm booking details, assigned table, and selected quantities remain intact; change a quantity and confirm review totals update.
- [ ] Confirm the booking and verify a confirmation number appears on the confirmation view.
- [ ] Confirm local storage contains the customer, confirmed booking, assigned table reference, and optional pre-order with item quantities and calculated totals.
- [ ] Reload Web and confirm the saved record remains in AsyncStorage; confirm that revisiting/reloading the confirmation flow does not create a duplicate booking.
- [ ] Confirm the confirmation view has a clear action to My Bookings.
- [ ] Confirm controls are readable and usable without horizontal overflow.
- [ ] Confirm no new dependency, backend, payment integration, or remote data source was added.

## Merge readiness
- [ ] Review the diff to confirm Phase 9 covers review, pre-confirmation edits, confirmation, and local persistence only.
- [ ] Confirm records follow `specs/tech-stack.md` and are suitable for later local phases.
- [ ] Confirm no unrelated project files or user changes were removed.
