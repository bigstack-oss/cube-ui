---
'@bigstack-oss/cube-ui': minor
---

`CubePasswordInput`'s show / hide icon is now a button: Tab reaches it after the input, Enter and Space toggle it, and it is named for what a press does ("Show Password" / "Hide Password", translated). It is disabled with the input, and focus and the value stay put after a toggle. `<test-id>-toggle` is now on the button. To support it, `CubeInput` takes a new `trailingButton` (`{ icon, label, onClick, 'data-testid'? }`): a button in the trailing slot, with the icon styled like `trailingIcon` and hidden from screen readers. `trailingIcon` is unchanged and stays decorative. Layout is unchanged.
