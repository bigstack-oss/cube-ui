---
'@bigstack-oss/cube-ui': patch
---

Form fields are now named and described for screen readers. `CubeTextarea` is named by its label without an `id` (it generates one, as `CubeInput` does), is marked invalid when it has an `errorMessage`, and is described by the error and then the character count. A `CubeDropdown` trigger with a `label` is named by the label, then its text ("Fruit Banana"). The DatePicker's Start and End inputs are named by their labels. `CubeInput`'s error icon is hidden from screen readers. Nothing changes visually.
