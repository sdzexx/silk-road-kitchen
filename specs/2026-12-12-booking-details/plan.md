# Plan — Booking details

## 1. Connect the booking entry point
- Replace the current placeholder UI at `/booking` with the booking form.
- Confirm the Home screen's **Book a table** action opens `/booking`.
- Keep `/booking` usable when opened directly.

## 2. Build the form controls
- Add name and phone inputs using standard React Native text inputs.
- Generate seven selectable local dates, starting today.
- Generate selectable 30-minute time chips from 12:00 through 22:00; disable
  slots earlier than the current time when the selected date is today.
- Add party-size controls for 1 through 12, defaulting to 2.
- Follow existing theme, spacing, and accessible control patterns. Keep the
  content scrollable on small screens.

## 3. Validate and pass the booking draft
- Validate trimmed name length, normalized Uzbekistan phone, selected date and
  time, and party-size range when **Continue** is pressed.
- Show field-specific inline errors and prevent navigation while any value is
  invalid, including a time that has become past since it was selected.
- On success, navigate to a simple next-step placeholder and pass the
  normalized booking draft in a form the next phase can consume. Do not add
  table lookup or availability behavior here.

## 4. Review the Phase 5 result
- Run the TypeScript and whitespace checks listed in `validation.md`.
- Follow the manual form and navigation checks on web, Android, and iPhone
  where available.

## Route outline
- Booking form: `src/app/booking.tsx` (`/booking`).
- Home entry: existing Home screen **Book a table** navigation.
- Valid continuation: a lightweight booking-flow placeholder route that
  receives the validated draft. Phase 6 can replace or extend this destination
  with table availability.
