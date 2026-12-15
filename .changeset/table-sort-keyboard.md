---
'@bigstack-oss/cube-ui': patch
---

Table columns can now be sorted from the keyboard. In `CubeBasicTable` and `CubeBatchActionTable`, a sortable header's label and arrow are one button, so clicking the label sorts too, and Enter and Space work. Sortable headers carry `aria-sort` (`descending`, `ascending` or `none`). `<test-id>-sort` is now on the button instead of the arrow. The label of a sortable column must not contain another control, since it is inside the button. `onRowClick` is unchanged; its docs now say how to make a clickable row work from the keyboard: put a button or link in the row.
