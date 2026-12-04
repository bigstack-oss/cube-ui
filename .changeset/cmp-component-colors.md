---
'@bigstack-oss/cube-ui': minor
---

Add component tokens: a color one component uses on its own, so a product can change that component without changing every component that shares the same token (`themes/componentTokens.css`, named `--cube-color-<component>-<variant>-<state>`). Each token defaults to the color the component used before, so CubeCOS, CubeEMP and CubeAIR look the same; CubeCMP overrides them to match its design review. They are not part of the public color class types (`BorderColorClass`, `FillColorClass`, ...), since they belong to one component and may be removed.

- `status-label`: `CubeStatus` neutral.
- `notification`: `CubeInlineNotification` and `CubeToast` neutral border and background.
- `message`: `CubeMessage` box and tag.
- `toggle`: `CubeToggle` checked, checked hover, and checked disabled.
- `content-switcher`: `CubeContentSwitcher` border, hover, md selected, and radius border.
- `date-picker`: `CubeDatePicker` trigger and day colors.
- `dropdown-filter`: `CubeDropdown` `withFilter` trigger and the search input in its menu.
- `search-bar`: `CubeSearchBar` item hover.
- `table`: selected row and selected row hover in `CubeBatchActionTable` and `CubeViewDetailsTable`.

`CubeSearchBar`'s filter input now uses `bg-scene-background` with a transparent border. Both resolve to the same color as before in every theme except CubeCMP.
