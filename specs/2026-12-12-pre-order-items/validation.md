# Validation - Pre-order items

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and check the flow on web, Android,
      and iPhone where available.
- [ ] From an eligible booking on `/booking/next`, tap **Add pre-order** and
      confirm the dedicated pre-order screen opens with booking context.
- [ ] Confirm menu dishes show their photo or placeholder, name, UZS price,
      and preparation time from local menu data.
- [ ] Add a dish and confirm its quantity starts at 1.
- [ ] Increment and decrement quantities; confirm item subtotals and the
      overall UZS total update correctly.
- [ ] Decrement an item to zero and use remove; confirm the item disappears
      and totals update. Confirm an empty selection displays 0 UZS.
- [ ] Continue with selected dishes and confirm booking draft, assigned table,
      item IDs, and quantities reach the review route.
- [ ] Continue without dishes (including **Skip pre-order** on
      `/booking/next`) and confirm the review route receives an empty item
      list with the booking draft and assigned table.
- [ ] Navigate back and forward cleanly; confirm current quantities and
      booking details are preserved.
- [ ] Confirm controls remain readable and usable without horizontal overflow.
- [ ] Confirm the flow uses local menu data and requires no new library,
      persistence, server, or remote asset.

## Merge readiness
- [ ] Review the diff to confirm the phase covers selection, quantities,
      subtotals, total, and review handoff only.
- [ ] Confirm no unrelated project files or user changes were removed.
