---
'@bigstack-oss/cube-ui': minor
---

**Breaking:** remove the `cosmos` color group. `*-cosmos-primary` and `*-cosmos-secondary` were aliases of the brand colors under a CubeCOS-only name; use `*-primary` and `*-secondary` instead (for example `bg-cosmos-primary` → `bg-primary`, `fill-cosmos-secondary` → `fill-secondary`). The colors are the same in every theme. The color class types (`FillColorClass`, `StrokeColorClass`, `BackgroundColorClass`, `BorderColorClass`, `TextColorClass`) now accept these names.
