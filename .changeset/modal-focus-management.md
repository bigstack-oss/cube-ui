---
'@bigstack-oss/cube-ui': minor
---

`CubeModal` now manages keyboard focus. When it opens, focus moves to its first control (or to the dialog when it has none); Tab and Shift+Tab cycle through its controls and no longer reach the page behind it; when it closes, focus returns to the control that opened it, if that is still on the page. The dialog now declares `aria-modal="true"`, which `CubeModal` held back until focus was managed. Focus that sits in a portal of another component, such as a dropdown menu opened inside the modal, is left alone. Apps that moved focus themselves when opening a modal should check that it still lands where they expect.
