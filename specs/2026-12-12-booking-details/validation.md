# Validation — Booking details

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and open it on web, Android, and
      iPhone where available.
- [ ] From Home, tap **Book a table** and confirm `/booking` opens. Also open
      `/booking` directly.
- [ ] Confirm the form starts with party size 2 and offers sizes 1 through 12.
- [ ] Confirm the date controls offer today and the following six days.
- [ ] Confirm time controls offer 12:00 through 22:00 in 30-minute intervals.
- [ ] For today, confirm past time slots are disabled and a stale/past time
      cannot be submitted.
- [ ] Submit with a blank or one-character name and confirm
      **Please enter your name.** appears inline.
- [ ] Submit with an invalid phone and confirm
      **Please enter a valid phone number (e.g. +998 90 123 45 67).** appears
      inline.
- [ ] Confirm valid phones with spaces or dashes are accepted and normalized
      before being passed forward.
- [ ] Check missing date, time, and party-size values show clear inline errors;
      confirm a party size outside 1–12 is rejected.
- [ ] Correct invalid fields and confirm the relevant inline errors clear or
      update.
- [ ] Submit valid details and confirm **Continue** opens the next-step
      placeholder with the booking draft values available.
- [ ] Confirm the screen remains readable and usable without horizontal
      overflow on supported layouts.
- [ ] Confirm no new library or remote asset is required.

## Merge readiness
- [ ] Review the diff to confirm this phase covers booking details and the
      validated continuation only; table availability remains for Phase 6.
- [ ] Confirm no unrelated project files or user changes were removed.
