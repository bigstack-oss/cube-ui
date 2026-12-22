---
'@bigstack-oss/cube-ui': minor
---

Add a shared shadow token, `shadow-xs` (`0 0 2px 0 rgba(0, 0, 0, 0.2)`), to the Tailwind preset. Components that wrote this shadow out by hand now use it: `CubeDatePicker`, `CubeStackCard`, `CubeToast`, `CubeInlineNotification`, `CubeDropdown`, `CubeToggle`, `CubeOverflowMenu`, `CubeCollapsiblePanelLayout`, `CubeSearchBar`, `CubeNagging` and the selected `CubeContentSwitcher` item. Nothing changes visually.

`CubeModal`, `CubeDashboardPanel`, `CubeGeneralPanel` and `CubeSideBar` set the shadow with an inline `style`, which a `className` could not override. It is now the `shadow-xs` class, so `className="shadow-none"` (or another `shadow-*`) replaces it. Use `shadow-xs` in your own code instead of an arbitrary value; it is named on Tailwind's size scale so that `tailwind-merge` treats it as a shadow.
