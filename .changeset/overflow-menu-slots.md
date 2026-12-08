---
'@bigstack-oss/cube-ui': minor
---

`CubeOverflowMenu`: follow the simplified menu design.

- `CubeOverflowMenu.Item` takes any `leading` / `trailing` content when it has no `type`: a status icon, an action icon, a `CubeToggle` or anything else. The six `type` presets still work and now fill the same two slots.
- New `isSelected` on `CubeOverflowMenu.Item` renders the title in semibold (as `boldTitle` does).
- New `closeOnClick` on `CubeOverflowMenu.Item` decides whether a click closes the menu. It defaults to false for `check-mark` and `toggle` items and true otherwise, as before.
- New `footer` on `CubeOverflowMenu` stays pinned below the list. The menu is now at most 442px tall, and the list scrolls inside it.
- New `CubeOverflowMenu.Skeleton` stands in for one item while it loads (`hasSubText`, `hasLeading`, `hasTrailing`), next to real titles and dividers.
- Items match the new design: 24px side padding, a 13px title, and a height set by their content (32px, or 49px with subtext).
