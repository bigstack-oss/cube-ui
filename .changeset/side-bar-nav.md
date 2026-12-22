---
'@bigstack-oss/cube-ui': minor
---

Add `CubeSideBarNav`, the navigation inside a sidebar as the CMP Design System 2026 draws it, in a light and a dark tone. It has `CubeSideBarNav.Section` (a block split from the next by a line), `Option` (an area, with its icon, a count and a link), `Group` (an area that opens in place to show its pages), `SubOption`, `Flyout` and `FlyoutItem` (a page that opens a short list beside it, on hover or a click), and `Picker` (the row that opens a list beside it, as the trigger of a `CubeOverflowMenu` with `placement="right-top"`). A row with an `href` is a link; with an `onClick` as well, a plain click calls it instead of following the link, so a router can navigate. `CubeSideBar` is unchanged.
