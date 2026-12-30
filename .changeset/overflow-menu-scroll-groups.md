---
'@bigstack-oss/cube-ui': minor
---

`CubeOverflowMenu` takes `scrollGroups`: every `CubeOverflowMenu.Group` then scrolls on its own once it is taller than five items and a title (204px), with its title scrolling along, and the menu holds no scroll of its own. The menu is as tall as its areas, down to the room the window leaves, where the areas shrink; a `CubeOverflowMenu.Divider` between the areas has no margin. Without `scrollGroups` nothing changes. The search field of a menu is now 62px tall with the SearchBar's grey background, as in the design.
