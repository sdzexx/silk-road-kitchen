# Plan — Home screen

## 1. Review the existing app shell
- Keep the Phase 1 Home, Menu, and My Bookings navigation structure.
- Identify the current Home route and the route used to open the Menu tab.
- Add a simple booking-flow placeholder entry point for the Home button; do
  not build later phase booking features here.

## 2. Build the Home screen content
- Replace the Home placeholder with the restaurant name, a clean local photo
  placeholder, and the approved daily opening hours.
- Add large **Book a table** and **View menu** buttons using React Native
  components and the existing `StyleSheet` approach.
- Connect **View menu** to the existing Menu tab.
- Connect **Book a table** to the placeholder booking route using existing
  Expo Router navigation. Avoid implementing the booking form.
- Check text sizing, spacing, and button usability on Android and iPhone
  screen layouts.

## 3. Review the Phase 2 result
- Follow the checks in `validation.md`.
- Confirm the changes are limited to the Home screen and its required button
  navigation.
- Leave menu, booking, and persistence functionality to their roadmap phases.
