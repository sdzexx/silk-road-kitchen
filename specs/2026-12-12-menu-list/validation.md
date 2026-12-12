# Validation — Menu list

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and open it in Expo Go or a
      development build.
- [ ] Open the Menu tab and confirm items are rendered from local TypeScript
      data without requiring a network connection.
- [ ] Confirm items are grouped under the agreed categories: Starters /
      Appetizers, Mains, Sides, Drinks, and Desserts.
- [ ] Confirm each item displays its name, local photo placeholder, UZS price,
      and preparation time or other agreed metadata.
- [ ] Confirm UZS prices use a consistent, readable format.
- [ ] Confirm longer preparation times around 45–60 minutes are represented
      and displayed.
- [ ] Check the menu at Android and iPhone screen sizes and confirm text,
      images, and rows do not overflow or become unreadable.
- [ ] Confirm no new library or remote asset is required to display the menu.

## Merge readiness
- [ ] Review the diff to confirm the phase covers local menu data and the
      grouped Menu tab screen only.
- [ ] Confirm search, category filters, dish detail navigation, and pre-order
      behavior remain outside this phase.
- [ ] Confirm no unrelated project files or user changes were removed.
