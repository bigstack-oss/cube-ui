---
'@bigstack-oss/cube-ui': patch
---

Table columns can now be sorted from the keyboard. In `CubeBasicTable` and `CubeBatchActionTable`, a sortable header's label and arrow are one button, so clicking the label sorts too, and Enter and Space work. Sortable headers carry `aria-sort` (`descending`, `ascending` or `none`). `<test-id>-sort` is now on the button instead of the arrow. When a sortable column's label is not text (an icon, or content with its own control), only the arrow is the button, named "Sort" and then the label's text. `onRowClick` is unchanged; its docs now say how to make a clickable row work from the keyboard: put a button or link in the row.
