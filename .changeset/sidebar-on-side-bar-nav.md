---
'@bigstack-oss/cube-ui': minor
---

`CubeSideBar` now draws its options with `CubeSideBarNav`. Its props do not change. Each option is a real `button` (reachable with the keyboard, with a focus ring) inside a `nav` named "Main navigation" (`主要導覽` in zh-TW), instead of a clickable `div`. The icon is 14 px, not 16 px, and the gap to the label is 10 px, so the label stays where it was. The color of the current option and of a hovered option are the new component tokens `--cube-color-side-bar-nav-current-bg`, `--cube-color-side-bar-nav-current-text` and `--cube-color-side-bar-nav-hover-bg`: CubeCOS, CubeEMP and CubeAIR keep the tinted current row, CubeCMP gets the solid primary one. The same tokens set the light `CubeSideBarNav`, so in CubeCOS, CubeEMP and CubeAIR its current area is the tint with primary text, not a solid fill.
