---
'@bigstack-oss/cube-ui': patch
---

`CubeModal`: after a click on a checkbox or a radio button in the modal, one Escape now closes it. Before, the first Escape only took the focus off the control. A text field still keeps the first Escape for itself.
