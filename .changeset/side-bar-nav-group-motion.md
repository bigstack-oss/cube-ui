---
'@bigstack-oss/cube-ui': minor
---

Animate `CubeSideBarNav.Group` opening and closing. The height of the group goes between nothing and the height of its pages, so the rows below move with it, and the header has one chevron that turns half a turn, not two icons that swap. A group that starts open does not animate. The pages stay mounted while the group is closed and, as before, cannot be reached with Tab or read by a screen reader (the group is now `inert` and `aria-hidden`, not `hidden`). With `prefers-reduced-motion: reduce` there is no motion and the group opens and closes at once. The duration (200 ms, ease-out) is a placeholder until the design answers. The props of the group do not change.
