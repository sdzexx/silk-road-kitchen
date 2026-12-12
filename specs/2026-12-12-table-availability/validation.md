# Validation — Table availability

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and check the flow on web, Android,
      and iPhone where available.
- [ ] From Home, open **Book a table**, enter valid details, and continue to
      `/booking/next`. Confirm the draft details arrive intact.
- [ ] Confirm a free table with enough seats is assigned automatically and
      its table number is shown.
- [ ] Confirm a table with fewer seats than the party size is not assigned.
- [ ] Confirm an occupied table is skipped and the next fitting free table is
      assigned.
- [ ] Confirm a confirmed reservation blocks its table for the same date and
      time, and a cancelled reservation does not.
- [ ] Request an unavailable slot and confirm up to three nearest available
      date/time alternatives appear with their assigned table numbers.
- [ ] Select an alternative and confirm its date, time, and assigned table
      become the active booking draft on `/booking/next`.
- [ ] Use the edit action and confirm name, phone, date, time, and party size
      are restored on `/booking`.
- [ ] Confirm past slots today are not offered as alternatives.
- [ ] Arrange no suitable tables across the seven-day window and confirm the
      empty state explains that there are no available times and offers edit.
- [ ] Confirm the screen is readable and usable without horizontal overflow.
- [ ] Confirm no additional library, server, or remote asset is required.

## Merge readiness
- [ ] Review the diff to confirm the phase covers local mock availability,
      alternative selection, and the booking draft only.
- [ ] Confirm no unrelated project files or user changes were removed.
