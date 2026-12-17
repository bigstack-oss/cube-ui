---
'@bigstack-oss/cube-ui': minor
---

The inputs of `CubeSearchBarFilter` and `CubeSearchBarGlobal` are now comboboxes with a listbox of suggestions, and work with the keyboard and screen readers. Focus stays in the input. Down and Up move the active suggestion (Up from the first goes back to the text), Enter runs the active one, and Escape closes the list and, once it is closed, clears the text. Shift+Delete removes an active recent suggestion. With no suggestion active, Enter does what it did before. Typing opens the list again after Escape. The input reports `aria-expanded`, `aria-controls`, `aria-autocomplete` and `aria-activedescendant`, and has a default name: your `aria-label` or `aria-labelledby`, or else the placeholder. Layout is unchanged; the active suggestion is outlined. Both use the `useListbox` helper from the Dropdown.

What to check in your code:

- Tests find the input with `getByRole('combobox', { name })`, not `textbox`. In `CubeSearchBarGlobal` with categories, the category picker is a second combobox, so the name matters.
- A suggestion is an `option`. A recent suggestion's × icon is now a plain `<span>`, not a `<button>`: it works with the mouse (find it by its `<test-id>-option-clear` ID), and the keyboard uses Shift+Delete. A control inside an option is not valid ARIA.
- A suggestion is described by "Press Shift+Delete to remove" when it is a recent one (new i18n string `component.searchBar.global.removeHint`).
- The default `aria-label` replaces a `<label htmlFor>` that points at the input; pass `aria-labelledby` to the label's id instead.
- Pressing a suggestion with the mouse no longer takes focus from the input.
