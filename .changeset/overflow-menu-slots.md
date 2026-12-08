---
'@bigstack-oss/cube-ui': minor
---

`CubeOverflowMenu`: follow the simplified menu design. **Breaking** for `CubeOverflowMenu.Item`.

- `CubeOverflowMenu.Item` takes any `leading` / `trailing` content instead of a `type`. Several elements in a fragment sit in a row.
- Clicking an item with `onClick` runs it and closes the menu. An item without `onClick` keeps the menu open, so a `CubeToggle` in it can be switched again.
- New `isSelected` renders the title in semibold.
- New `CubeOverflowMenu.CheckMark` for `leading`: unchecked, it stays invisible but keeps its space, so titles line up.
- New `footer` on `CubeOverflowMenu` stays pinned below the list. The menu is now at most 442px tall, and the list scrolls inside it.
- New `CubeOverflowMenu.Skeleton` stands in for one item while it loads (`hasSubText`, `hasLeading`, `hasTrailing`), next to real titles and dividers.
- Items match the new design: 24px side padding, a 13px title, and a height set by their content (32px, or 49px with subtext).

Removed from `CubeOverflowMenu.Item`, with their replacements:

| Removed                                         | Use instead                                                                                                                       |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `type="plain"`                                  | no `type`                                                                                                                         |
| `type="check-mark"` + `isChecked`               | `leading={<CubeOverflowMenu.CheckMark checked={isChecked} />}`                                                                    |
| `type="menu-icon"` + `MenuIcon`                 | `leading={<MenuIcon className="icon-md" />}`                                                                                      |
| `type="custom-leading-element"` + `element`     | `leading={element}`                                                                                                               |
| `type="trailing-icon"` + `TrailingIcon`         | `trailing={<TrailingIcon className="icon-md" />}`                                                                                 |
| `type="toggle"` + `checked` / `onCheckedChange` | `trailing={<CubeToggle checked={checked} aria-label={title} onCheckedChange={onCheckedChange} />}`, without `onClick` on the item |
| `boldTitle`                                     | `isSelected`                                                                                                                      |
| `CubeOverflowMenuItemType`                      | —                                                                                                                                 |

A `check-mark` item used to keep the menu open after a click; an item with `onClick` now closes it.
