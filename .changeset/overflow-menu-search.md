---
'@bigstack-oss/cube-ui': minor
---

`CubeOverflowMenu` takes a `search` field for a menu with many items: pass `<CubeOverflowMenu.Search label value onChange resultCount />` to `search`, and it is pinned above the list. The menu does not filter; the field reports what was typed and the product decides which items to draw, in the browser or on a server. With it the menu opens with focus in the field; ArrowDown and ArrowUp move from the field to the first and last item, and back to the field from the ends of the list; typing in the field never starts the typeahead; Escape clears the text, then closes the menu when the field is empty. The field is named by `label`, controls the list, and `resultCount` is announced to screen readers ("3 results", "No results", in en-US and zh-TW). Its test ID is `<test-id>-search`. The field is 62px tall with the SearchBar's grey background. A menu without `search` is unchanged.
