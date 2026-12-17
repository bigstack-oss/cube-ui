---
'@bigstack-oss/cube-ui': minor
---

The `CubeDatePicker` calendar is now a dialog that works with the keyboard and screen readers. The trigger reports `aria-haspopup="dialog"` and `aria-expanded`. Opening the calendar moves focus to the selected day (or today), Tab and Shift+Tab stay inside it, and Escape cancels, returns focus to the trigger, and leaves a modal around it open. The calendar opens on the month of the selected day, not on the month last browsed.

The days are a `grid` with column headers, and each day is a `gridcell` with `aria-selected` and `aria-current="date"` for today. The grid has one Tab stop: Left and Right move a day, Up and Down a week, Home and End to the start and end of the week, PageUp and PageDown a month; Enter or Space chooses the day. The month title is a live region, so a change of month is announced. Layout is unchanged.

What to check in your code:

- A day button is named by its full date (for example "Wednesday, November 25, 2026"), not by its number. Tests find a day with `getByRole('button', { name: 'Wednesday, November 25, 2026' })` or by its `<test-id>-day` ID.
- Each day button now sits inside a `gridcell`, and the calendar is `role="dialog"`: tests find it with `getByRole('dialog', { name: 'November 2026' })`.
