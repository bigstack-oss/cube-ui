---
'@bigstack-oss/cube-ui': patch
---

A floating menu that fits neither below nor above its trigger no longer flips upward and leaves the window. It flips only when the other side has more room, and `CubeDropdown` and `CubeOverflowMenu` menus cap their height to the room on the side they open on and scroll inside. In a 760 px window with 16 options, a dropdown menu used to start 166 px above the top of the window; it now fits.

The flip rule applies to every floating element: tooltips, the date picker and the search bar menus now also stay on the side with more room when neither side fits, instead of flipping to the smaller side. Only the two menus cap their height. Floating elements publish the room on the chosen side as the CSS variable `--cube-floating-max-height`, and the other elements ignore it.
