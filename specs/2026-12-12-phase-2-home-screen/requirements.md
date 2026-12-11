# Requirements — Home screen

## Purpose
Give guests a clear introduction to Silk Road Kitchen and direct them to the
two main actions: starting a table booking or browsing the menu.

## Scope

### Included
- Show the restaurant name, **Silk Road Kitchen**, on the Home screen.
- Show a clean, local placeholder component or bundled placeholder asset in
  the restaurant photo area. The placeholder must make the photo area clear
  without requiring a remote image or an image library.
- Show the opening information **Daily 11:00 AM – 11:00 PM**.
- Show prominent, readable **Book a table** and **View menu** buttons.
- Make **Book a table** open a simple booking-flow placeholder entry point.
  The full booking form is later roadmap work and is not part of this phase.
- Make **View menu** open the existing Menu tab.
- Use the existing Expo Router navigation, React Native components, and
  `StyleSheet`; add no dependencies.
- Keep the Home screen usable on Android and iPhone layouts, with large,
  accessible controls and readable text.

### Excluded
- A final restaurant photograph or remote image loading.
- Menu data, categories, dish details, or pre-order controls.
- Booking forms, table availability, saved bookings, or confirmation.
- Changes to the Menu or My Bookings features beyond navigation needed by the
  Home screen buttons.
- New libraries, backend services, accounts, or online payments.

## Decisions
- The current roadmap phase is **Phase 2 — Home screen**.
- Use the temporary opening hours **Daily 11:00 AM – 11:00 PM** until the
  restaurant provides confirmed hours.
- Use a clean placeholder component or bundled placeholder asset for the
  restaurant photo area so the screen can proceed before a final photo is
  available.
- **Book a table** opens a simple booking-flow placeholder entry point,
  because no booking route exists yet. The full booking flow belongs to later
  phases; this phase does not build booking form behavior.
- **View menu** opens the Menu tab already present in the app shell.
- Follow the project's existing navigation and visual approach. Do not add a
  package for the placeholder, buttons, or layout.

## Context
- Phase 1 provides Home, Menu, and My Bookings tabs with placeholder screens.
- The roadmap calls for a restaurant photo, stated opening information, and
  clear buttons that open the expected flow or tab.
- The wireframe and UML materials do not specify opening hours or identify a
  restaurant photo. The values above are approved temporary placeholders.
- The mission calls for large, clear controls and readable text on Android
  and iPhone.
