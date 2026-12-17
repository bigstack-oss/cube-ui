---
'@bigstack-oss/cube-ui': minor
---

`CubeDropdown` and the category picker of `CubeSearchBarGlobal` are now comboboxes with a listbox, and work with the keyboard and screen readers. Enter, Space or an arrow key opens the menu; Up, Down, Home and End move the active option; Enter or Space chooses it (a checkbox dropdown toggles it and stays open, "All" included); Escape closes the menu and keeps focus on the trigger; Tab closes it and moves on. With a search filter, focus moves into the field when the keyboard opens the menu, and typing narrows the list. The trigger reports `aria-expanded`, the menu is a `listbox` of `option`s with `aria-selected` and `aria-disabled`, the filter field has a name, and "No Data" is announced. Layout is unchanged; the option that the keyboard is on is outlined, and a checkbox option now shows a pointer cursor over its whole row.

`CubeHeader`'s language switcher and `CubePagination`'s page size use `CubeDropdown`, so they change the same way.

What to check in your code:

- Tests find the trigger with `getByRole('combobox', { name })`, not `button`.
- A checkbox option is an `option`, not a `checkbox`: use `getByRole('option', { name })` and `aria-selected`. The `<test-id>-option` ID moved from the checkbox's `<label>` to the option row, so a Playwright `.check()` on it becomes `.click()`.
- The category picker's trigger is a `<button>` now, not a `<div>`.
