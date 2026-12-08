---
'@bigstack-oss/cube-ui': patch
---

zh-TW strings now use the terms proposed in the shared Bigstack glossary (Reset and Details are still `proposed` there, so they may change again):

- Date picker Reset button: 重置 → 重設.
- `component.table.rowDetails`: 詳細資料 → 詳細資訊. This is also the zh-TW accessible name (`aria-label`) of the table's row-details button; update tests that find it by name.
- `component.logConsole.copyDetails` tooltip: 點擊複製細節 → 點擊複製詳細資訊.
- Status reaction Failed: 失敗 → 已失敗, the same as the host status (status labels in the past participle start with 已).
- Status reaction Done: 完成 → 已完成, the same as the host Finished status.
