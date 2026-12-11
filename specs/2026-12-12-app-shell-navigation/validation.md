# Validation — App shell and navigation

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and open it in Expo Go or a
      development build.
- [ ] On Android, Home, Menu, and My Bookings appear in that order in the
      bottom tab bar.
- [ ] On iPhone, Home, Menu, and My Bookings appear in that order in the
      bottom tab bar.
- [ ] Tapping each tab shows the matching placeholder title and selected-tab
      state.
- [ ] The app opens without Expo welcome/tutorial content on its main routes.
- [ ] The app still starts with the dependencies already listed in the
      project; no new library is required.

## Merge readiness
- [ ] Review the diff to confirm this phase contains only the app shell and
      navigation, with feature screens left for later roadmap phases.
- [ ] Confirm no unrelated project files or user changes were removed.
