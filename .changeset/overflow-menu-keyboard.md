---
'@bigstack-oss/cube-ui': minor
---

`CubeOverflowMenu` is now a menu button that works with the keyboard and screen readers. Enter, Space or Down opens it on the first item; the arrows, Home, End and typing a title move; Enter or Space runs the item; Esc closes it and returns focus to the trigger; Tab closes it and moves on. It renders the `menu`, `menuitem`, `menuitemcheckbox` and `separator` roles and describes itself on the trigger. Layout is unchanged.

New: `CubeOverflowMenu.Group`, a title that names its items for screen readers, and `closeOnClick={false}` on an item, which keeps the menu open after a click.

What to check in your code:

- `triggerElement` must be a `<button>` with a name. A custom component must pass all its props to its `<button>`.
- `leading` and `trailing` content can no longer be clicked on its own, since a menu item cannot hold a control. For a `CubeToggle`, the whole item is now the switch: give the item `isSelected`, `onClick` and `closeOnClick={false}`.
- `isSelected` now has no default. Set it to `true` or `false` on an item that can be selected, and leave it out for an action.
- Tests find an item with `getByRole('menuitem', { name })`, or `menuitemcheckbox` when it has `isSelected`.
