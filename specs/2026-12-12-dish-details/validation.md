# Validation — Dish details

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and open it on Android, iPhone, and
      web.
- [ ] Open the Menu tab and tap a dish; confirm its details screen opens.
- [ ] Confirm the details screen shows the selected dish's local photo or
      placeholder, name, UZS price, and preparation time.
- [ ] Use the back action and confirm the app returns to the Menu tab.
- [ ] Open an invalid dish route ID and confirm a not-found message and a way
      back are shown.
- [ ] Confirm text and images remain readable and do not overflow on Android,
      iPhone, and web layouts.
- [ ] Confirm no new library or remote asset is required.

## Merge readiness
- [ ] Review the diff to confirm the phase covers menu-to-details navigation
      and the four agreed dish fields only.
- [ ] Confirm quantity controls, ordering, and pre-order behavior remain
      outside this phase.
- [ ] Confirm no unrelated project files or user changes were removed.
