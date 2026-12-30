---
'@bigstack-oss/cube-ui': minor
---

`CubeInlineNotification` can hold a `CubeLogConsole`. A new `detail` prop takes a block that sits below the message, starts at the left edge of the message and fills the rest of the notification's width, while the icon, the title and the message stay in one row above it and the link and the close icon stay at the top right. Its test ID is `<test-id>-detail`. Without `detail` the layout is unchanged. `CubeLogConsole` gets `copyVariant` (`'text'` by default, or `'icon'`): the icon variant shows only the copy icon, named by `copyTooltip` (or "Click to copy details") for assistive technology, and copies and confirms as before. For a log that is longer than fits, pass `logWrapperClassName="max-h-60 overflow-y-auto"`; the console then scrolls inside the notification.
