---
'@bigstack-oss/cube-ui': minor
---

Add a shared shadow token, `shadow-xs` (`0 0 2px 0 rgba(0, 0, 0, 0.2)`), to the Tailwind preset. Components that wrote this shadow out by hand now use it: `CubeDatePicker`, `CubeStackCard`, `CubeToast`, `CubeInlineNotification`, `CubeDropdown`, `CubeToggle`, `CubeOverflowMenu`, `CubeCollapsiblePanelLayout`, `CubeSearchBar`, `CubeNagging` and the selected `CubeContentSwitcher` item. Nothing changes visually.

`CubeModal`, `CubeDashboardPanel`, `CubeGeneralPanel` and `CubeSideBar` set the shadow with an inline `style`, which a `className` could not override. It is now the `shadow-xs` class, so `className="shadow-none"` (or another `shadow-*`) replaces it. A `shadow-*` already passed in `className` to one of these components, which used to have no effect, now applies.

In your own code, use `shadow-xs` instead of an arbitrary value if your Tailwind build uses the cube-ui preset. A project that only loads the compiled cube-ui CSS also gets the class, but a build with its own Tailwind and no preset does not know it (Tailwind v4 has a different `shadow-xs`). It is named on Tailwind's size scale so that `tailwind-merge` treats it as a shadow.
