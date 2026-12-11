# Validation — Home screen

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and open it in Expo Go or a
      development build.
- [ ] The Home tab shows **Silk Road Kitchen**, the local photo placeholder,
      and **Daily 11:00 AM – 11:00 PM**.
- [ ] The photo placeholder renders without a network connection.
- [ ] Tapping **View menu** opens the Menu tab.
- [ ] Tapping **Book a table** opens the simple booking-flow placeholder
      without requiring a completed booking implementation.
- [ ] Both buttons are easy to identify and use, and the Home content remains
      readable on Android and iPhone layouts.
- [ ] No new library is required for the Home screen.

## Merge readiness
- [ ] Review the diff to confirm this phase contains the Home screen and only
      the navigation needed by its two buttons.
- [ ] Confirm the temporary hours and photo placeholder are clearly marked
      for replacement when final restaurant details and a photo are supplied.
- [ ] Confirm no unrelated project files or user changes were removed.
