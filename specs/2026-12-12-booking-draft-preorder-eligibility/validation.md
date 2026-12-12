# Validation - Booking draft and pre-order eligibility

The phase is ready to merge when all checks below pass.

## Automated checks
- [ ] `npx tsc --noEmit` completes without errors.
- [ ] `git diff --check` reports no whitespace errors.

## App checks
- [ ] Start the app with `npx expo start` and check the flow on web, Android,
      and iPhone where available.
- [ ] From Home, open **Book a table**, enter valid details, and continue to
      `/booking/next` with an available table.
- [ ] Confirm the draft shows guest name, phone, date, time, party size, and
      assigned table.
- [ ] Select an alternative in Phase 6 and confirm the draft uses the
      alternative date, time, and assigned table.
- [ ] For a booking more than two hours away, confirm **Add pre-order** is
      enabled and **Skip pre-order** records a table-only choice.
- [ ] For a booking exactly two hours away, confirm **Add pre-order** is
      enabled.
- [ ] For a booking less than two hours away, confirm **Add pre-order** is
      disabled, the cutoff is explained, and table-only booking remains
      available.
- [ ] Confirm eligibility is rechecked when **Add pre-order** is pressed.
- [ ] Confirm **Add pre-order** and **Skip pre-order** keep the draft and
      selected choice on `/booking/next` for the following phase.
- [ ] Use **Edit booking details** and confirm name, phone, date, time, and
      party size are restored on `/booking`.
- [ ] Confirm controls are readable and usable without horizontal overflow.
- [ ] Confirm no additional library, persistence, server, or remote asset is
      required.

## Merge readiness
- [ ] Review the diff to confirm the phase covers the booking draft,
      eligibility cutoff, choice, and edit action only.
- [ ] Confirm no unrelated project files or user changes were removed.
