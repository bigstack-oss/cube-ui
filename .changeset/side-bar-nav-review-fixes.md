---
'@bigstack-oss/cube-ui': patch
---

Fix `CubeSideBarNav` after review. A flyout the pointer opens no longer takes focus after one that was opened with the keyboard. Escape on such a flyout moves focus back to the row only if it was on the row or in the list, so it no longer pulls focus out of a field elsewhere. A current row that is a button (every `CubeSideBar` option, and an `Option` without an `href`) now has `aria-current="page"`, and an `aria-current` the caller sets is kept. The flyout row no longer has `aria-haspopup`, as its list is a group of links, not a menu.
