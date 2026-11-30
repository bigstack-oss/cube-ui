---
'@bigstack-oss/cube-ui': minor
---

Add `data-testid` to the remaining components a test reads or operates, so UI tests in Playwright and Selenium do not depend on labels, styles or the display language. It follows the rules of the earlier test-ID changes: the ID goes on the element a test acts on, parts derive `<test-id>-<part>`, and a component renders no test IDs unless one is set.

- Feedback and read-outs: `CubeMessage`, `CubeNagging`, `CubeInformation`, `CubeIconText`, `CubeStatusReaction` (also `data-status`), `CubeStackCard`, `CubeLoadingSpinner`, `CubeProgressBar`, `CubeResourceUsageBar`, `CubeProgressBarChart`.
- Panels: `CubeGeneralPanel` (and its title bar), `CubeDashboardPanel` (and `CubeDashboardPanel.Item`), `CubeCollapsiblePanelLayout` with its left and right panels.
- Charts: `CubePercentagePieChart`, `CubeCountSegmentedChart` (each count keyed by its name), `CubeSegmentedBar`, `CubeColumnChart` (its bars are drawn on a canvas, so only the chart and its empty state are tagged).
- New parts in the shared vocabulary: `-label`, `-time`, `-tag`, `-subtext`, `-used`, `-over-threshold` and `-bar`.

`CubeSkeleton`, `CubeIcon`, `CubeStroke`, the dividers and the colour dots stay untagged: no test acts on or reads them. The Overview / Test IDs page lists every part.
