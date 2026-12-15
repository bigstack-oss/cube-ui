---
'@bigstack-oss/cube-ui': patch
---

Clickable icons are now named buttons that work with the keyboard: Tag close, Nagging close, the inline and toast notification close, Upload file remove and progress cancel, Dropdown clear, SearchBar clear (Filter and Global), recent-suggestion remove, and DatePicker previous and next month. Each has a translated name ("Remove {tag}", "Clear Search", "Next Month", ...) and is disabled with its component. Clearing a SearchBar returns focus to its input. Decorative icons are hidden from screen readers. The Dropdown clear button is no longer nested in the trigger button: the trigger's box is now a `<div>` that holds both, and the trigger's `className` goes on that box. Layout is unchanged.
