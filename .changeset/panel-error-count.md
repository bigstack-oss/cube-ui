---
'@bigstack-oss/cube-ui': minor
---

`CubeDashboardPanel`: the error count is now part of the translation (`component.panel.error`: `{{count}} error`, zh-TW `{{count}} 個錯誤`), so each locale decides where the number goes. The rendered text is unchanged. If you override `component.panel.error` or `component.panel.error_other` with `addCubeUiTranslations`, include `{{count}}`, or the number disappears.
