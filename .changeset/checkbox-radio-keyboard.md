---
'@bigstack-oss/cube-ui': patch
---

`CubeCheckbox` and `CubeRadioButton` can now be used with the keyboard. Their native input was hidden with `display: none`, so Tab skipped them and screen readers could not find them; it is now visually hidden, and a focus ring shows on the box or dot when it has keyboard focus. Space toggles a checkbox; radio buttons that share a `name` move and select with the arrow keys. A `CubeCheckbox` with `checked={null}` is now reported as partially checked ("mixed") instead of unchecked. Nothing changes visually until a user tabs to the control.
