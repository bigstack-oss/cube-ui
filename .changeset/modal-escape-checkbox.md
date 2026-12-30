---
'@bigstack-oss/cube-ui': patch
---

`CubeModal`: while a checkbox or a radio button in the modal has focus, one Escape now closes it. Before, the first Escape only took the focus off the control, so a click on one of them needed two. A text field still keeps the first Escape for itself.
