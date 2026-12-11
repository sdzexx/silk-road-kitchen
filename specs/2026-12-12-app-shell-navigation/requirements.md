# Requirements — App shell and navigation

## Purpose
Replace the Expo starter experience with the Silk Road Kitchen app shell. This
phase gives guests a simple way to reach Home, Menu, and My Bookings. It does
not implement the booking or menu flows yet.

## Scope

### Included
- Remove the visible Expo welcome and Explore tutorial content from the app's
  main routes.
- Show three bottom tabs labeled **Home**, **Menu**, and **My Bookings**, in
  that order.
- Open a simple placeholder screen for each tab, with a title that makes the
  selected section clear.
- Use the existing Expo Router `NativeTabs` setup, project dependencies, and
  styling approach.
- Support the tab shell on Android and iPhone.

### Excluded
- The designed Home content (restaurant photo, opening information, and
  “Book a table” and “View menu” buttons), which belongs to the next roadmap
  phase.
- Menu data, categories, dish details, and pre-order controls.
- Booking forms, availability checks, saved bookings, AsyncStorage, and
  cancellation.
- Online payment, backend services, or new third-party libraries.

## Decisions
- The current roadmap phase is **Phase 1 — App shell and navigation**.
- Phase 1 screens are placeholders only; Phase 2 will build the Home screen.
- Keep the existing Expo Router `NativeTabs` navigation and existing
  dependencies; do not add a library for this phase.
- Use the labels **Home**, **Menu**, and **My Bookings**, following the mission
  and roadmap wording.
- Follow the design photos' bottom-tab navigation. The photos do not define
  placeholder-screen content; keep those screens plain and easy to understand.
- Keep the existing uncommitted `specs/tech-stack.md` change on this feature
  branch.

## Context
- Stakeholders want a simple app with few steps and clear, large controls that
  works on Android and iPhone.
- The mission calls for the Home, Menu, and My Bookings guest sections.
- The wireframe shows a bottom tab bar. Its third label says “Booking”; this
  phase uses “My Bookings,” as specified in the mission and roadmap.
- The project currently uses Expo Router `NativeTabs`, with Home and Explore
  example routes. Keep its file-based navigation and replace the starter
  experience with the three app sections.
- The app's feature screens will be delivered in later roadmap phases.
