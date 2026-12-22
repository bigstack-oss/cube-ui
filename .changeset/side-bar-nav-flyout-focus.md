---
'@bigstack-oss/cube-ui': patch
---

Fix the focus and the labels of the `CubeSideBarNav` flyout. Choosing an item now puts focus back on the flyout row if it was on the row or in the list, so it no longer drops to the page when the list closes; focus in a field elsewhere stays there. A flyout row has `aria-controls` that points at its list while the list is open. A current `FlyoutItem` that is a button now has `aria-current="page"`, like a link.
