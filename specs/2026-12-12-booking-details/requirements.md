# Requirements — Booking details

## Purpose
Let a guest provide and validate the contact and visit details needed to start
a table booking.

## Scope

### Included
- Open the booking form from the Home screen's **Book a table** action, and
  make the form available directly at `/booking`.
- Collect guest name, phone number, date, time, and party size.
- Use standard React Native controls, including `Pressable` and `ScrollView`,
  for selectable date and time chips and party size controls.
- Offer today and the following six calendar dates, based on the device's local
  date.
- Offer restaurant time slots from 12:00 through 22:00 in 30-minute steps.
  Disable past slots for today and reject a past slot if submitted.
- Offer party sizes from 1 through 12 guests, with a default of 2.
- Trim the name and require at least two characters. For an empty or too-short
  name, show **Please enter your name.**
- Accept Uzbekistan phone numbers in the `+998` country format followed by
  nine digits, allowing spaces or dashes in the input. For an invalid phone,
  show **Please enter a valid phone number (e.g. +998 90 123 45 67).**
- Require a selected upcoming date and valid time slot, plus a party size from
  1 through 12. Show clear inline errors for missing or past values.
- Keep validation errors next to their fields, and clear or update an error
  when the guest corrects that field.
- Provide a **Continue** action. A valid submission passes a normalized booking
  draft (trimmed name, normalized phone, date, time, and guest count) to the
  next booking-flow step. The next-step destination is a lightweight
  continuation placeholder for a later phase; it does not perform table
  availability checks in this phase.
- Use existing Expo Router, React Native, TypeScript, and `StyleSheet` only.
  Add no external date/time picker or other library.
- Keep controls large, readable, and usable on web, Android, and iPhone.

### Excluded
- Finding or assigning a table, checking availability, or suggesting alternate
  times. These belong to Phase 6.
- Booking persistence, confirmation numbers, pre-order eligibility or items,
  and kitchen handoff.
- A server, account system, or additional library.

## Decisions
- The current roadmap phase is **Phase 5 — Booking details**.
- The booking screen is the existing `/booking` route, opened from Home and
  available by direct navigation.
- Dates are generated as the device's local today plus the next six calendar
  days. Times are 12:00 to 22:00 inclusive, every 30 minutes. Times earlier
  than the current local time are unavailable for today.
- Party size defaults to 2 and can be selected from 1 to 12.
- Name validation uses the trimmed value and requires at least two characters.
- Phone validation ignores spaces and dashes for checking and requires the
  `+998` prefix followed by exactly nine digits. Pass the normalized phone
  value forward.
- Invalid submission stays on the form and displays inline errors. Valid
  submission navigates to a continuation placeholder with the validated draft
  available to the next phase.
- The form uses only the dependencies already in the project.

## Context
- Phase 2 added the Home screen's **Book a table** action. The existing
  `/booking` route currently displays a placeholder.
- Phase 5 in `specs/roadmap.md` calls for guest name, phone, date, time, and
  party size, with clear required-field feedback.
- The wireframe shows a booking screen with date, time, party-size controls,
  and a forward action. The UML sequence begins with the guest choosing a
  date, time, and guest count; actual table lookup is Phase 6.
- The mission requires readable controls on Android and iPhone. The form also
  supports web as requested for this phase.
