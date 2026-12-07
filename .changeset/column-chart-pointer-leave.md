---
'@bigstack-oss/cube-ui': patch
---

`CubeColumnChart`: when the pointer leaves the chart, the bars and their labels return to full color and `onEmptyHover` is called. Before, the other bars stayed dimmed until the pointer came back, because Chart.js doesn't call `onHover` on leaving the canvas.
