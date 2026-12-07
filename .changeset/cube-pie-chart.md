---
'@bigstack-oss/cube-ui': minor
---

Add `CubePieChart`: a pie chart (Chart.js) with a legend that shows each item's share of the total. It follows `CubeColumnChart`: generic `data` (`{ id, label, value }`), theme colors read from `--cube-color-chart-1` … `chart-24`, hover dims the other slices, `onSliceClick` / `onSliceHover` / `onEmptyHover` / `tooltipCallbackFn`, a skeleton, and a "No Data" state. Test IDs: the chart, `-item` and `-value` per legend item (with `data-key`, the item's id), and `-empty`.
