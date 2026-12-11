# Plan — App shell and navigation

## 1. Replace the Expo example screens
- Remove the welcome and Explore example content from the guest-facing routes.
- Keep the existing Expo Router project structure and make the Home route a
  simple placeholder screen.
- Add simple Menu and My Bookings placeholder screens with clear screen titles.
- Remove only template-specific components that are no longer used by these
  routes; keep shared project setup that the app still needs.

## 2. Set up the three app tabs
- Update the existing Expo Router `NativeTabs` configuration.
- Provide tabs labeled Home, Menu, and My Bookings, in that order.
- Connect each tab to its matching placeholder route and use the existing
  project styling and icon approach without adding libraries.
- Keep the tab bar usable on Android and iPhone.

## 3. Check the app shell
- Confirm each tab opens the matching placeholder and the selected tab changes
  correctly.
- Confirm the app starts using the existing Expo commands and dependencies.
- Run the validation steps in `validation.md` before merging this phase.
