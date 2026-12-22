---
'@bigstack-oss/cube-ui': minor
---

Add `CubeBadge`: a small pill that shows a count, from the Number component of the CMP Design System 2026 in Figma. It takes `count`, `max` (default `999`; a larger number shows as `999+`) and `disabled`. It has no margin of its own; set one with `className`.

`CubeTabs.Tab`'s `number` and the `notificationCount` of a `CubeSideBar` option now draw a `CubeBadge` instead of a private copy, so they follow the design: a pill that grows with its digits (it was a fixed circle), and a number above 999 shows as `999+` (it was `N` above 99). The text color is a component token, `badge-text` (and `badge-disabled-text`): CubeCMP uses white, as designed, and the other themes keep the dark text they had.

What to check in your code: a test that looked for `N` in a tab or option with a count above 99 should now look for the number itself, up to 999, or `999+` above that.
