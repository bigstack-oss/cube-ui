# @bigstack-oss/cube-ui

## 0.11.0

### Minor Changes

- a1da68d: `CubeInlineNotification` can hold a `CubeLogConsole`. A new `detail` prop takes a block that sits below the message, starts at the left edge of the message and fills the rest of the notification's width, while the icon, the title and the message stay in one row above it and the link and the close icon stay at the top right. Its test ID is `<test-id>-detail`. Without `detail` the layout is unchanged. `CubeLogConsole` gets `copyVariant` (`'text'` by default, or `'icon'`): the icon variant shows only the copy icon, named by `copyTooltip` (or "Click to copy details") for assistive technology, and copies and confirms as before. For a log that is longer than fits, pass `logWrapperClassName="max-h-60 overflow-y-auto"`; the console then scrolls inside the notification.
- fb927da: `CubeOverflowMenu` takes `scrollGroups`: every `CubeOverflowMenu.Group` then scrolls on its own once it is taller than five items and a title (204px), with its title scrolling along, and the menu holds no scroll of its own. The menu is as tall as its areas, down to the room the window leaves, where the areas shrink; a `CubeOverflowMenu.Divider` between the areas has no margin. Anything outside a group is still one list that scrolls. Without `scrollGroups` nothing changes.
- 82b12e5: `CubeOverflowMenu` takes a `search` field for a menu with many items: pass `<CubeOverflowMenu.Search label value onChange resultCount />` to `search`, and it is pinned above the list. The menu does not filter; the field reports what was typed and the product decides which items to draw, in the browser or on a server. With it the menu opens with focus in the field; ArrowDown and ArrowUp move from the field to the first and last item, and back to the field from the ends of the list; typing in the field never starts the typeahead; Escape clears the text, then closes the menu when the field is empty. The field is named by `label`, controls the list, and `resultCount` is announced to screen readers ("3 results", "No results", in en-US and zh-TW). Its test ID is `<test-id>-search`. The field is 62px tall with the SearchBar's grey background. A menu without `search` is unchanged.

### Patch Changes

- e52304f: `CubeModal`: while a checkbox or a radio button in the modal has focus, one Escape now closes it. Before, the first Escape only took the focus off the control, so a click on one of them needed two. A text field still keeps the first Escape for itself.

## 0.10.0

### Minor Changes

- 44e1c4d: Add one scrollbar style, the `cube-scrollbar` class, drawn as the CMP Design System draws its scroller: a 4 px rounded thumb (`#A9AFBC` at 80 %) on no track, in an 8 px bar. Its size, gap and color are CSS variables (`--cube-scrollbar-size`, `--cube-scrollbar-gap`, `--cube-scrollbar-thumb`), the same in every theme. Chromium and Safari read the `::-webkit-scrollbar` rules; Firefox gets a thin bar in the same color. Every component that scrolls now uses it: `CubeDropdown` and `CubeSearchBar` (the option list), `CubeOverflowMenu`, `CubeModal` (the body), `CubeBasicTable`, `CubeDetailsTable`, `CubeDashboardPanel`, `CubeGeneralPanel`, `CubeLogConsole`, `CubeViewDetailsTable` (a long title) and `CubeTextarea`. A test fails for a scrolling class list without the class in the components and their helpers (Storybook `*.stories.tsx` files are not read). A product can put the class on its own scrolling elements, such as a sidebar's navigation. The bar is 8 px wide where a classic browser scrollbar (Windows, Linux, or macOS with "always show scrollbars") is about 15 px, so content beside a scrolling area gets a little more room there. On macOS with a trackpad it is the other way round: styling the scrollbar turns off the system's overlay scrollbar, so the bar is now always visible and takes 8 px of width where the overlay took none. The thumb is about 1.9:1 against white, below the 3:1 that WCAG 1.4.11 asks of an interface component; it is the Figma's color, and design has been asked. The Figma keeps 5 px between the thumb and the edge, and this keeps 2 px, because a bar that takes layout width cannot do both; the values are placeholders until the design answers.

## 0.9.0

### Minor Changes

- 6ad8f6c: Add motion tokens, and turn off motion for `prefers-reduced-motion`. Three durations (`--cube-duration-fast` 100 ms, `--cube-duration-base` 200 ms, `--cube-duration-slow` 300 ms) and two easings (`--cube-ease-out`, `--cube-ease-in-out`) are CSS variables, used as `duration-[var(--cube-duration-base)]` so `tailwind-merge` still lets a `className` replace them. The components that have a transition use them, and every transition now has `motion-reduce:transition-none`, so with reduced motion on, a component reaches its final state at once. Most durations are unchanged. Those that moved: the colors of `CubeButton`, `CubeToggle`, `CubeOverflowMenu`, `CubeContentSwitcher` and the rows of `CubeSideBarNav` go from 150 ms to 100 ms, and the chevrons of `CubeDropdown` and `CubeSearchBar`, the thumb of `CubeToggle`, the sorting arrow of `CubeBasicTable` and the expanding row of `CubeViewDetailsTable` go from 150 ms to 200 ms. `CubeSideBarNav.Group` uses the `base` duration and `ease-out`, with the same 200 ms as before. The values are placeholders until the design answers. The loading indicators (`CubeSkeleton`, `CubeLoadingSpinner`) are not changed.
- ec9ba52: Animate `CubeSideBarNav.Group` opening and closing. The height of the group goes between nothing and the height of its pages, so the rows below move with it, and the header has one chevron that turns half a turn, not two icons that swap. A group that starts open does not animate. The pages stay mounted while the group is closed and, as before, cannot be reached with Tab or read by a screen reader (the group is now `inert` and `aria-hidden`, not `hidden`). With `prefers-reduced-motion: reduce` there is no motion and the group opens and closes at once. The duration (200 ms, ease-out) is a placeholder until the design answers. The props of the group do not change.

## 0.8.0

### Minor Changes

- b5da4ea: Add `CubeBadge`: a small pill that shows a count, from the Number component of the CMP Design System 2026 in Figma. It takes `count`, `max` (default `999`; a larger number shows as `999+`) and `disabled`. It has no margin of its own; set one with `className`.

  `CubeTabs.Tab`'s `number` and the `notificationCount` of a `CubeSideBar` option now draw a `CubeBadge` instead of a private copy, so they follow the design: a pill that grows with its digits (it was a fixed circle), and a number above 999 shows as `999+` (it was `N` above 99). The text color is a component token, `badge-text` (and `badge-disabled-text`): CubeCMP uses white, as designed, and the other themes keep the dark text they had.

  What to check in your code: a test that looked for `N` in a tab or option with a count above 99 should now look for the number itself, up to 999, or `999+` above that.

- 181a5e3: Add monochrome icons `MonochromeUserFilled`, `MonochromeTrendDown01`, `MonochromeCheckmarkCircle` and `MonochromeWarningCircle`, from the Icons page of the CMP Design System 2026 in Figma. All use `currentColor`, so they follow the text color. `MonochromeCheckmarkCircle` is the outline of `MonochromeCheckmarkCircleFill`, and `MonochromeWarningCircle` is the outline of `MonochromeWarningFilled`. For a rising trend, flip `MonochromeTrendDown01` vertically (`-scale-y-100`), as the design does.
- cf34e46: Add a `placement` prop to `CubeOverflowMenu`. Besides `bottom-left` (the default), `bottom-right`, `top-left` and `top-right`, a menu can open beside its trigger with `right-top`, `right-bottom`, `left-top` and `left-bottom`, for a trigger in a sidebar. A menu that does not fit opens on the other side, or lines up with the other edge.
- 5806b45: Add a shared shadow token, `shadow-xs` (`0 0 2px 0 rgba(0, 0, 0, 0.2)`), to the Tailwind preset. Components that wrote this shadow out by hand now use it: `CubeDatePicker`, `CubeStackCard`, `CubeToast`, `CubeInlineNotification`, `CubeDropdown`, `CubeToggle`, `CubeOverflowMenu`, `CubeCollapsiblePanelLayout`, `CubeSearchBar`, `CubeNagging` and the selected `CubeContentSwitcher` item. Nothing changes visually.

  `CubeModal`, `CubeDashboardPanel`, `CubeGeneralPanel` and `CubeSideBar` set the shadow with an inline `style`, which a `className` could not override. It is now the `shadow-xs` class, so `className="shadow-none"` (or another `shadow-*`) replaces it. A `shadow-*` already passed in `className` to one of these components, which used to have no effect, now applies.

  In your own code, use `shadow-xs` instead of an arbitrary value if your Tailwind build uses the cube-ui preset. A project that only loads the compiled cube-ui CSS also gets the class, but a build with its own Tailwind and no preset does not know it (Tailwind v4 has a different `shadow-xs`). It is named on Tailwind's size scale so that `tailwind-merge` treats it as a shadow.

- 717963c: Add `CubeSideBarNav`, the navigation inside a sidebar as the CMP Design System 2026 draws it, in a light and a dark tone. It has `CubeSideBarNav.Section` (a block split from the next by a line), `Option` (an area, with its icon, a count and a link), `Group` (an area that opens in place to show its pages), `SubOption`, `Flyout` and `FlyoutItem` (a page that opens a short list beside it, on hover or a click), and `Picker` (the row that opens a list beside it, as the trigger of a `CubeOverflowMenu` with `placement="right-top"`). A row with an `href` is a link; with an `onClick` as well, a plain click calls it instead of following the link, so a router can navigate. `CubeSideBar` is unchanged.
- 717963c: `CubeSideBar` now draws its options with `CubeSideBarNav`. Its props do not change. Each option is a real `button` (reachable with the keyboard, with a focus ring) inside a `nav` named "Main navigation" (`主要導覽` in zh-TW), instead of a clickable `div`. The icon is 14 px, not 16 px, and the gap to the label is 10 px, so the label stays where it was. The color of the current option and of a hovered option are the new component tokens `--cube-color-side-bar-nav-current-bg`, `--cube-color-side-bar-nav-current-text` and `--cube-color-side-bar-nav-hover-bg`: CubeCOS, CubeEMP and CubeAIR keep the tinted current row, CubeCMP gets the solid primary one. The same tokens set the light `CubeSideBarNav`, so in CubeCOS, CubeEMP and CubeAIR its current area is the tint with primary text, not a solid fill.

### Patch Changes

- 2ca7d30: A floating menu that fits neither below nor above its trigger no longer flips upward and leaves the window. It flips only when the other side has more room, and `CubeDropdown` and `CubeOverflowMenu` menus cap their height to the room on the side they open on and scroll inside. In a 760 px window with 16 options, a dropdown menu used to start 166 px above the top of the window; it now fits.

  The flip rule applies to every floating element: tooltips, the date picker and the search bar menus now also stay on the side with more room when neither side fits, instead of flipping to the smaller side. Only the two menus cap their height. Floating elements publish the room on the chosen side as the CSS variable `--cube-floating-max-height`, and the other elements ignore it.

- d4c6e05: Fix the focus and the labels of the `CubeSideBarNav` flyout. Choosing an item now puts focus back on the flyout row if it was on the row or in the list, so it no longer drops to the page when the list closes; focus in a field elsewhere stays there. A flyout row has `aria-controls` that points at its list while the list is open. A current `FlyoutItem` that is a button now has `aria-current="page"`, like a link.
- 717963c: Fix `CubeSideBarNav` after review. A flyout the pointer opens no longer takes focus after one that was opened with the keyboard. Escape on such a flyout moves focus back to the row only if it was on the row or in the list, so it no longer pulls focus out of a field elsewhere. A current row that is a button (every `CubeSideBar` option, and an `Option` without an `href`) now has `aria-current="page"`, and an `aria-current` the caller sets is kept. The flyout row no longer has `aria-haspopup`, as its list is a group of links, not a menu.

## 0.7.0

### Minor Changes

- c639cfd: The `CubeDatePicker` calendar is now a dialog that works with the keyboard and screen readers. The trigger reports `aria-haspopup="dialog"` and `aria-expanded`. Opening the calendar moves focus to the selected day (or today), Tab and Shift+Tab stay inside it, and Escape cancels, returns focus to the trigger, and leaves a modal around it open. The calendar opens on the month of the selected day, not on the month last browsed.

  The days are a `grid` with column headers, and each day is a `gridcell` with `aria-selected` and `aria-current="date"` for today. The grid has one Tab stop: Left and Right move a day, Up and Down a week, Home and End to the start and end of the week, PageUp and PageDown a month; Enter or Space chooses the day. The month title is a live region, so a change of month is announced. Layout is unchanged.

  What to check in your code:
  - A day button is named by its full date (for example "Wednesday, November 25, 2026"), not by its number. Tests find a day with `getByRole('button', { name: 'Wednesday, November 25, 2026' })` or by its `<test-id>-day` ID.
  - Each day button now sits inside a `gridcell`, and the calendar is `role="dialog"`: tests find it with `getByRole('dialog', { name: 'November 2026' })`.

- 582cac9: `CubeDropdown` and the category picker of `CubeSearchBarGlobal` are now comboboxes with a listbox, and work with the keyboard and screen readers. Enter, Space or an arrow key opens the menu; Up, Down, Home and End move the active option; Enter or Space chooses it (a checkbox dropdown toggles it and stays open, "All" included); Escape closes the menu and keeps focus on the trigger; Tab closes it and moves on. With a search filter, focus moves into the field when the keyboard opens the menu, and typing narrows the list. The trigger reports `aria-expanded`, the menu is a `listbox` of `option`s with `aria-selected` and `aria-disabled`, the filter field has a name, and "No Data" is announced. Layout is unchanged; the option that the keyboard is on is outlined, and a checkbox option now shows a pointer cursor over its whole row.

  `CubeHeader`'s language switcher and `CubePagination`'s page size use `CubeDropdown`, so they change the same way.

  What to check in your code:
  - Tests find the trigger with `getByRole('combobox', { name })`, not `button`.
  - A checkbox option is an `option`, not a `checkbox`: use `getByRole('option', { name })` and `aria-selected`. The `<test-id>-option` ID moved from the checkbox's `<label>` to the option row, so a Playwright `.check()` on it becomes `.click()`.
  - The category picker's trigger is a `<button>` now, not a `<div>`.

- 7f7446d: `CubeOverflowMenu` is now a menu button that works with the keyboard and screen readers. Enter, Space or Down opens it on the first item; the arrows, Home, End and typing a title move; Enter or Space runs the item; Esc closes it and returns focus to the trigger; Tab closes it and moves on. It renders the `menu`, `menuitem`, `menuitemcheckbox` and `separator` roles and describes itself on the trigger. Layout is unchanged.

  New: `CubeOverflowMenu.Group`, a title that names its items for screen readers, and `closeOnClick={false}` on an item, which keeps the menu open after a click.

  What to check in your code:
  - `triggerElement` must be a `<button>` with a name. A custom component must pass all its props to its `<button>`.
  - `leading` and `trailing` content can no longer be clicked or hovered on its own, since a menu item cannot hold a control. A `CubeTooltip` there no longer opens; put the explanation in `subText`. For a `CubeToggle`, the whole item is now the switch: give the item `isSelected`, `onClick` and `closeOnClick={false}`.
  - `children` and `footer` should hold only `CubeOverflowMenu` parts. The arrow keys do not reach another control, such as a `CubeButton` in the footer, and Tab closes the menu; use an item instead.
  - `isSelected` now has no default. Set it to `true` or `false` on an item that can be selected, and leave it out for an action.
  - Tests find an item with `getByRole('menuitem', { name })`, or `menuitemcheckbox` when it has `isSelected`.

- f47a710: `CubePasswordInput`'s show / hide icon is now a button: Tab reaches it after the input, Enter and Space toggle it, and it is named for what a press does ("Show Password" / "Hide Password", translated). It is disabled with the input, and focus and the value stay put after a toggle. `<test-id>-toggle` is now on the button. To support it, `CubeInput` takes a new `trailingButton` (`{ icon, label, onClick, 'data-testid'? }`): a button in the trailing slot, with the icon styled like `trailingIcon` and hidden from screen readers. `trailingIcon` is unchanged and stays decorative. Layout is unchanged.
- fee43bf: The inputs of `CubeSearchBarFilter` and `CubeSearchBarGlobal` are now comboboxes with a listbox of suggestions, and work with the keyboard and screen readers. Focus stays in the input. Down and Up move the active suggestion (Up from the first goes back to the text), Enter runs the active one, and Escape closes the list and, once it is closed, clears the text. Shift+Delete removes an active recent suggestion. With no suggestion active, Enter does what it did before. Typing opens the list again after Escape. The input reports `aria-expanded`, `aria-controls`, `aria-autocomplete` and `aria-activedescendant`, and has a default name: your `aria-label` or `aria-labelledby`, or else the placeholder. Layout is unchanged; the active suggestion is outlined. Both use the `useListbox` helper from the Dropdown.

  What to check in your code:
  - Tests find the input with `getByRole('combobox', { name })`, not `textbox`. In `CubeSearchBarGlobal` with categories, the category picker is a second combobox, so the name matters.
  - A suggestion is an `option`. A recent suggestion's × icon is now a plain `<span>`, not a `<button>`: it works with the mouse (find it by its `<test-id>-option-clear` ID), and the keyboard uses Shift+Delete. A control inside an option is not valid ARIA.
  - A suggestion is described by "Press Shift+Delete to remove" when it is a recent one (new i18n string `component.searchBar.global.removeHint`).
  - The default `aria-label` replaces a `<label htmlFor>` that points at the input; pass `aria-labelledby` to the label's id instead.
  - Pressing a suggestion with the mouse no longer takes focus from the input.

### Patch Changes

- 5914aed: `CubeCheckbox` and `CubeRadioButton` can now be used with the keyboard. Their native input was hidden with `display: none`, so Tab skipped them and screen readers could not find them; it is now visually hidden, and a focus ring shows on the box or dot when it has keyboard focus. Space toggles a checkbox; radio buttons that share a `name` move and select with the arrow keys. A `CubeCheckbox` with `checked={null}` is now reported as partially checked ("mixed") instead of unchecked. Nothing changes visually until a user tabs to the control.
- 3543e69: CubeCMP: the Light button now has white text, and a secondary CubeHyperlink uses the brand secondary color (hover one step lighter). Other themes keep their colors; both now come from component tokens (`--cube-color-button-light-text`, `--cube-color-hyperlink-secondary`, `--cube-color-hyperlink-secondary-hover`).
- 61d96b6: Form fields are now named and described for screen readers. `CubeTextarea` is named by its label without an `id` (it generates one, as `CubeInput` does), is marked invalid when it has an `errorMessage`, and is described by the error and then the character count. A `CubeDropdown` trigger with a `label` is named by the label, then its text ("Fruit Banana"). The DatePicker's Start and End inputs are named by their labels. `CubeInput`'s error icon is hidden from screen readers. Nothing changes visually.
- 8ee5169: Clickable icons are now named buttons that work with the keyboard: Tag close, Nagging close, the inline and toast notification close, Upload file remove and progress cancel, Dropdown clear, SearchBar clear (Filter and Global), recent-suggestion remove, and DatePicker previous and next month. Each has a translated name ("Remove {tag}", "Clear Search", "Next Month", ...) and is disabled with its component. Clearing a SearchBar returns focus to its input. Decorative icons are hidden from screen readers. The Dropdown clear button is no longer nested in the trigger button: the trigger's box is now a `<div>` that holds both, and the trigger's `className` goes on that box. Layout is unchanged.
- c81f40f: Table columns can now be sorted from the keyboard. In `CubeBasicTable` and `CubeBatchActionTable`, a sortable header's label and arrow are one button, so clicking the label sorts too, and Enter and Space work. Sortable headers carry `aria-sort` (`descending`, `ascending` or `none`). `<test-id>-sort` is now on the button instead of the arrow. When a sortable column's label is not text (an icon, or content with its own control), only the arrow is the button, named "Sort" and then the label's text. `onRowClick` is unchanged; its docs now say how to make a clickable row work from the keyboard: put a button or link in the row.

## 0.6.0

### Minor Changes

- 3a3ae36: Installing cube-ui no longer installs Storybook. Packages used only to build or document cube-ui moved to `devDependencies`: `storybook`, `@storybook/react`, `@storybook/react-vite`, `vite-plugin-svgr`, `autoprefixer`, `@types/lodash`, `classnames`, `prism-react-renderer` and `@fontsource/*`; the unused `prop-types` is removed. A new app now installs 88 packages instead of 272. cube-ui's CSS never loaded the `@fontsource` fonts: the app loads them, and an app that imports `@fontsource/inter`, `@fontsource/urbanist` or `@fontsource/noto-sans-tc` should list them in its own dependencies. The README's new Fonts section lists the weights the components use.

### Patch Changes

- 5ca1d81: The package now loads in plain Node (Vitest, SSR, Node scripts), not only through a bundler. The ESM build imports `tailwindcss/defaultTheme.js`, `dayjs/plugin/utc.js`, `dayjs/locale/zh-tw.js` and per-method `lodash/<name>.js`, which Node can resolve. The CommonJS build is now `dist/*.cjs`, so `require('@bigstack-oss/cube-ui')` works; before, Node read the `.js` files as ES modules and failed. `require` now resolves to its own type declarations (`dist/*.d.cts`), so TypeScript accepts the import in a CommonJS project. Apps can drop workarounds such as Vitest's `server.deps.inline: ['@bigstack-oss/cube-ui']`.

## 0.5.0

### Minor Changes

- 51e6b20: Add `CubePieChart`: a pie chart (Chart.js) with a legend that shows each item's share of the total. It follows `CubeColumnChart`: generic `data` (`{ id, label, value }`), theme colors read from `--cube-color-chart-1` … `chart-24`, hover dims the other slices, `onSliceClick` / `onSliceHover` / `onEmptyHover` / `tooltipCallbackFn`, a skeleton, and a "No Data" state. Test IDs: the chart, `-item` and `-value` per legend item (with `data-key`, the item's id), and `-empty`.
- ade857e: `CubeOverflowMenu`: follow the simplified menu design. **Breaking** for `CubeOverflowMenu.Item`.
  - `CubeOverflowMenu.Item` takes any `leading` / `trailing` content instead of a `type`. Several elements in a fragment sit in a row.
  - Clicking an item with `onClick` runs it and closes the menu. An item without `onClick` keeps the menu open, so a `CubeToggle` in it can be switched again.
  - New `isSelected` renders the title in semibold.
  - New `CubeOverflowMenu.CheckMark` for `leading`: unchecked, it stays invisible but keeps its space, so titles line up.
  - New `footer` on `CubeOverflowMenu` stays pinned below the list. The menu is now at most 442px tall, and the list scrolls inside it.
  - New `CubeOverflowMenu.Skeleton` stands in for one item while it loads (`hasSubText`, `hasLeading`, `hasTrailing`), next to real titles and dividers.
  - Items match the new design: 24px side padding, a 13px title, and a height set by their content (32px, or 49px with subtext).

  Removed from `CubeOverflowMenu.Item`, with their replacements:

  | Removed                                         | Use instead                                                                                                                       |
  | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
  | `type="plain"`                                  | no `type`                                                                                                                         |
  | `type="check-mark"` + `isChecked`               | `leading={<CubeOverflowMenu.CheckMark checked={isChecked} />}`                                                                    |
  | `type="menu-icon"` + `MenuIcon`                 | `leading={<MenuIcon className="icon-md" />}`                                                                                      |
  | `type="custom-leading-element"` + `element`     | `leading={element}`                                                                                                               |
  | `type="trailing-icon"` + `TrailingIcon`         | `trailing={<TrailingIcon className="icon-md" />}`                                                                                 |
  | `type="toggle"` + `checked` / `onCheckedChange` | `trailing={<CubeToggle checked={checked} aria-label={title} onCheckedChange={onCheckedChange} />}`, without `onClick` on the item |
  | `boldTitle`                                     | `isSelected`                                                                                                                      |
  | `CubeOverflowMenuItemType`                      | —                                                                                                                                 |

  A `check-mark` item used to keep the menu open after a click; an item with `onClick` now closes it.

- 408bcf1: `CubeDashboardPanel`: the error count is now part of the translation (`component.panel.error`: `{{count}} error`, zh-TW `{{count}} 個錯誤`), so each locale decides where the number goes. The rendered text is unchanged. If you override `component.panel.error` or `component.panel.error_other` with `addCubeUiTranslations`, include `{{count}}`, or the number disappears.

### Patch Changes

- 7208d46: `CubeColumnChart`: when the pointer leaves the chart, the bars and their labels return to full color and `onEmptyHover` is called. Before, the other bars stayed dimmed until the pointer came back, because Chart.js doesn't call `onHover` on leaving the canvas.
- 524db8b: `CubeDropdown`: the gap between the label and the dropdown is now 4px at both sizes (was 8px at `md`, 6px at `sm`). The loading skeleton keeps the same gap, so the height doesn't change when loading ends.
- f25fe65: zh-TW strings now use the terms proposed in the shared Bigstack glossary (Reset and Details are still `proposed` there, so they may change again):
  - Date picker Reset button: 重置 → 重設.
  - `component.table.rowDetails`: 詳細資料 → 詳細資訊. This is also the zh-TW accessible name (`aria-label`) of the table's row-details button; update tests that find it by name.
  - `component.logConsole.copyDetails` tooltip: 點擊複製細節 → 點擊複製詳細資訊.
  - Status reaction Failed: 失敗 → 已失敗, the same as the host status (status labels in the past participle start with 已).
  - Status reaction Done: 完成 → 已完成, the same as the host Finished status.

- 524db8b: `CubeInput`, `CubePasswordInput` and `CubeTextarea`: the gap between the label and the field is now 4px (was 6px). The help or error message stays 6px below the field, and the loading skeletons use the same gaps.

## 0.4.0

### Minor Changes

- 288c78a: Add component tokens: a color one component uses on its own, so a product can change that component without changing every component that shares the same token (`themes/componentTokens.css`, named `--cube-color-<component>-<variant>-<state>`). Each token defaults to the color the component used before, so CubeCOS, CubeEMP and CubeAIR look the same; CubeCMP overrides them to match its design review. They are not part of the public color class types (`BorderColorClass`, `FillColorClass`, ...), since they belong to one component and may be removed.
  - `status-label`: `CubeStatus` neutral.
  - `notification`: `CubeInlineNotification` and `CubeToast` neutral border and background.
  - `message`: `CubeMessage` box and tag.
  - `toggle`: `CubeToggle` checked, checked hover, and checked disabled.
  - `content-switcher`: `CubeContentSwitcher` border, hover, md selected, and radius border.
  - `date-picker`: `CubeDatePicker` trigger and day colors.
  - `dropdown-filter`: `CubeDropdown` `withFilter` trigger and the search input in its menu.
  - `search-bar`: `CubeSearchBar` item hover.
  - `table`: selected row and selected row hover in `CubeBatchActionTable` and `CubeViewDetailsTable`.

  `CubeSearchBar`'s filter input now uses `bg-scene-background` with a transparent border. Both resolve to the same color as before in every theme except CubeCMP.

- 39248b4: Visual updates from the CMP design review, applied to every theme:
  - `CubeToggle`: the knob is 18px with a 1px gap to the track on every side, and its shadow is `0 0 2px rgba(0,0,0,0.2)`.
  - `CubeNagging`: no border.
  - `CubeInlineNotification` and `CubeToast`: add a `0 0 2px rgba(0,0,0,0.2)` shadow.

- 13c8e35: Add the CubeCMP color palette (`CubeThemeProvider theme="cubeCMP"`), from the CMP Design System 2026 in Figma
- 435191c: An icon-only `CubeButton` now requires an accessible name in its type: `aria-label`, or `aria-labelledby` pointing at visible text. Without one it has no name for screen readers, or for `getByRole('button', { name })` in tests.

  **Breaking for apps that render an icon-only button without one:** add an `aria-label`. For the same reason, `CubeHeaderFunctionBarItem.hoverMessage` is now required: it names the item's icon-only button, and an item without it had no name.

- 96c3ba4: `CubeModal` now manages keyboard focus. When it opens, focus moves to its first control (or to the dialog when it has none); Tab and Shift+Tab cycle through its controls and no longer reach the page behind it; when it closes, focus returns to the control that opened it, if that is still on the page. The dialog now declares `aria-modal="true"`, which `CubeModal` held back until focus was managed. Focus that sits in a portal of another component, such as a dropdown menu opened inside the modal, is left alone. Apps that moved focus themselves when opening a modal should check that it still lands where they expect.
- 99c131e: Add monochrome icons `MonochromeAiServices`, `MonochromeAlert`, `MonochromeAutoScaling`, `MonochromeBilling`, `MonochromeCloudProvider`, `MonochromePolicies` and `MonochromeDialogUpdate`, and update the `MonochromeKubernetes` artwork. All use `currentColor`, so they follow the text color.

  Rename `MonochromeRequests` to `MonochromeDialog` (same artwork). Replace `MonochromeRequests` with `MonochromeDialog` in your code.

- f9dc1fd: **Breaking:** `CubeTag` colors are numbered instead of named, because what each color looks like depends on the product theme. Rename `color` values: `default` → `color-1` (also the new default), `primary-blue` → `color-2`, `blue` → `color-3`, `cyan` → `color-4`, `dark` → `color-5`. The colors themselves don't change.
- 09dad5f: **Breaking:** remove the `cosmos` color group. `*-cosmos-primary` and `*-cosmos-secondary` were aliases of the brand colors under a CubeCOS-only name; use `*-primary` and `*-secondary` instead (for example `bg-cosmos-primary` → `bg-primary`, `fill-cosmos-secondary` → `fill-secondary`). The colors are the same in every theme. The color class types (`FillColorClass`, `StrokeColorClass`, `BackgroundColorClass`, `BorderColorClass`, `TextColorClass`) now accept these names.
- 94d18f0: Add `data-testid` support for UI test automation. `CubeButton`, `CubeInput` and `CubeModal` accept `data-testid` and put it on the element a test acts on; `CubeInput` and `CubeModal` also tag their parts (`<test-id>-help`, `-error`, `-title`, `-body`, `-close`, `-cancel`, `-action`), including the modal content rendered in a portal. Components render no test IDs unless one is set. A new Overview / Test IDs page in Storybook documents the rule.

  A closed `CubeModal` is now also hidden with `visibility: hidden` once it has faded out, so UI tests can tell an open modal from a closed one and its buttons can no longer be reached by the keyboard. `CubeInput` now shows its help message when `errorMessage` is `true` or an empty string, instead of an empty footer. An empty `data-testid` renders no attribute. The `CubeTestIdProps` type is exported for wrapper components.

- 2fdde7a: Add `data-testid` support to the details tables, the step process and the log console:
  - `CubeDetailsTable`: on the `<table>`, with `-header`, `-row` (with `data-key`, the title unless `CubeDetailsTable.Row` passes one) and `-value`.
  - `CubeViewDetailsTable`: everything `CubeBasicTable` tags, plus `-expand` on each row's expand button and `-detail` on each detail item (with `data-key`, its title unless the item passes one: `CubeViewDetailsTableDetailItem` accepts `data-key`).
  - `CubeStepProcess`: on the process, with `-item` and `data-key` set to the step number unless `CubeStepProcess.Item` passes one.
  - `CubeLogConsole`: on the console, with `-title`, `-copy` and `-log`.

- c783803: Add `data-testid` support to the feedback and status components:
  - `CubeInlineNotification`: on the notification, with `-title` and `-close`.
  - `CubeToastProvider`: on the list of toasts; each toast gets `<test-id>-item` with `data-key` (its `id`) and `<test-id>-item-close`.
  - `CubeTag`: on the tag, with `-close`; it also accepts `data-key`.
  - `CubeStatus`: on the status, which then carries `data-status`, its untranslated value.
  - `CubeTooltip`: on the visible tooltip only, while it is shown.

- 42e824a: Add `data-testid` support to more components for UI test automation:
  - `CubeTextarea`: on the `<textarea>`; its error message gets `<test-id>-error`.
  - `CubePasswordInput`: the show / hide icon gets `<test-id>-toggle`.
  - `CubeCheckbox` and `CubeRadioButton`: on the visible label, because the `<input>` inside it is hidden (the test ID used to reach the hidden input, which a test cannot click). **Behavior change:** a test that selected the input through its `data-testid` now gets the label; click or `check()` the label, and read the state from the input inside it (`label.locator('input')`).
  - `CubeToggle`: on the switch button.

- ed77593: Add `data-testid` support to `CubeHeader`: on the header, with `-quick-access` (each link, with `data-key`), `-action` (each function button, with `data-key`) and `-language` (the language dropdown, with its `-trigger`, `-menu` and `-option` parts; options are keyed by their `value`). A `data-key` defaults to the item's `hoverMessage`; `CubeHeaderQuickAccess` and `CubeHeaderFunctionBarItem` accept `data-key` to override it.
- bc900e5: Add `data-testid` support to the table input, the file upload and the date picker:
  - `CubeTableInput`: on the `<input>`; the error icon gets `<test-id>-error` and its tooltip `<test-id>-tooltip`.
  - `CubeUpload`: on the wrapper, with `-button`, `-input` (the hidden file input, which Playwright's `setInputFiles` can fill), `-file`, `-progress` and `-error`, and `-file-cancel`, `-progress-abort` and `-error-close` for their buttons.
  - `CubeDatePicker`: on the trigger button; the calendar, rendered in a portal, gets `-menu`, `-start`, `-end`, `-prev`, `-next`, `-month`, `-reset`, `-apply`, and `-day` for each day with `data-key` set to its date (`YYYY-MM-DD`).

- 7f40793: Add `data-testid` support to the menu components, including the parts they render in a portal:
  - `CubeDropdown`: a wrapper, `-trigger`, `-menu`, `-option`, `-all`, `-search`, `-clear` and `-empty`.
  - `CubeOverflowMenu`: `-trigger` (unless the trigger has its own test ID), `-menu` and `-item`.
  - `CubeSearchBarFilter` and `CubeSearchBarGlobal`: on the `<input>`, with `-clear`, `-menu`, `-option`, and for the global search `-option-clear` and the category picker's `-category-*` parts.

  Repeated items (options, menu items, suggestions, categories) also carry `data-key`, their text unless the consumer passes one (`CubeDropdown.Item`, `CubeOverflowMenu.Item`, `CubeSearchBarFilter.Item`, `CubeSearchBarGlobal.Item` and `CubeCheckbox` accept `data-key`). The new `CubeTestKeyProps` type is exported.

- fbaa5fb: Add `data-testid` support to the components that frame a page, so a UI test can move around an app:
  - `CubeSideBar`: on the bar, with `-logo`, `-username`, `-data-center`, `-version`, `-option` and `-link`. Options and links carry `data-key` (their label or text, unless they pass one: `CubeSideBarComboboxOptionProps` and `CubeSideBarBottomLinkProps` accept `data-key`).
  - `CubeBreadcrumb`: on the trail, with `-item` and `data-key` on each item (`CubeBreadcrumb.Item` accepts `data-key`).
  - `CubeBackButton`: on the header, with `-back`, `-title`, `-details` and `-link`.
  - `CubeHyperlink`: `data-testid` and `data-key` on the link it renders.

- c46884c: Add `data-testid` support to the navigation components:
  - `CubeTabs`: on the tab bar; each tab gets `<test-id>-tab` with `data-key`.
  - `CubeContentSwitcher`: on the switcher; each item gets `<test-id>-item` with `data-key`.
  - `CubePagination`: on the pager, with `-first`, `-prev`, `-page` (keyed by page number), `-next`, `-last`, `-go-to`, `-view` (the items-per-page dropdown and its parts) and `-total`.

  `CubeTabs.Tab` and `CubeContentSwitcher.Item` accept `data-key`.

- 7bee9f3: Add `data-testid` support to the tables:
  - `CubeBasicTable`: on the `<table>`; rows get `<test-id>-row` with `data-key` (the row `id`, or what the new `getRowTestKey` prop returns), sub rows `-sub-row`, cells `-cell` and headers `-header` with `data-column`, sort arrows `-sort`, and the empty row `-empty`.
  - `CubeBatchActionTable`: the same, plus `-select` on each row checkbox and `-all` on the header checkbox.

  `CubeBasicTable.Column` accepts `data-column` for a column without a `property`.

- 46e3acc: Add `data-testid` to the remaining components a test reads or operates, so UI tests in Playwright and Selenium do not depend on labels, styles or the display language. It follows the rules of the earlier test-ID changes: the ID goes on the element a test acts on, parts derive `<test-id>-<part>`, and a component renders no test IDs unless one is set.
  - Feedback and read-outs: `CubeMessage`, `CubeNagging`, `CubeInformation`, `CubeIconText`, `CubeStatusReaction` (also `data-status`), `CubeStackCard`, `CubeLoadingSpinner`, `CubeProgressBar`, `CubeResourceUsageBar`, `CubeProgressBarChart`.
  - Panels: `CubeGeneralPanel` (and its title bar), `CubeDashboardPanel` (and `CubeDashboardPanel.Item`), `CubeCollapsiblePanelLayout` with its left and right panels.
  - Charts: `CubePercentagePieChart`, `CubeCountSegmentedChart` (each count keyed by its name), `CubeSegmentedBar`, `CubeColumnChart` (its bars are drawn on a canvas, so only the chart and its empty state are tagged).
  - New parts in the shared vocabulary: `-label`, `-time`, `-tag`, `-subtext`, `-used`, `-over-threshold` and `-bar`.

  `CubeSkeleton`, `CubeIcon`, `CubeStroke`, the dividers and the colour dots stay untagged: no test acts on or reads them. The Overview / Test IDs page lists every part.

- 22ae629: Add the `scene-white` color token (`bg-scene-white`, `text-scene-white`), always `#ffffff`. Components now use it for white surfaces and white text instead of `grey-0`, so a theme whose `grey-0` is not white (CubeCMP: `#f5f5f5`) still shows white panels, inputs, and modals.

### Patch Changes

- 28ad28f: Improve accessibility of `CubeModal` and `CubeInput`. `CubeModal` is now a dialog named by its title (`role="dialog"`, `aria-labelledby`), so assistive technology announces it and `getByRole('dialog', { name })` finds it. `CubeInput` marks the input invalid when it shows an error, and uses its help or error message as the input's accessible description, keeping any `aria-describedby` the consumer passes.
- cba9ba0: Update the scene gradient (`background-scene-gradient`, `bg-image-scene-gradient`) to the design values:
  - CubeEMP: `#955bff 6%`, `#bf0fff 30%`, `#d19f66 70%`, `#b8e70f 94%` (was a primary-to-secondary placeholder).
  - CubeCMP: `#16bdce 4%`, `#c2ab3b 49%`, `#ff9259 94%` (was inherited from CubeCOS).

## 0.3.0

### Minor Changes

- f1e672a: Add CubeIconText
- 72fd419: Add CubeInlineNotification
- 193c741: Add the CubeAIR theme, replace the placeholder CubeEMP palette with the real one, and let each theme set its whole scene gradient
- 1d327ce: Add CubeProgressBarChart
- 8970f21: Add CubeDashboardPanel
- c934366: Add CubeBreadcrumb
- ff32238: Add CubeDatePicker (migrated from CosDatePicker) with `useCubeDatePickerDisplayDates` and `CubeTimeZoneContext`
- a52e161: Add CubeModal
- 58b5f9f: Add CubeStackCard
- 59c7a74: Add CubeDetailsTable
- 4d3de25: Add CubeInformation
- 696d911: Add CubeHeader (migrated from CosHeader) with the quick access bar, language dropdown and function bar
- cc5414d: Add CubeCountSegmentedChart (migrated from CosCountSegmentedChart)
- 4c2ec14: Add CubeUpload (migrated from CosUpload) with `.File`, `.ProgressBar` and `.Error`
- 6ded4bd: Add CubeNagging
- 3fe25c4: Add CubeCollapsiblePanelLayout
- 0546ef9: Add CubeSegmentedBar
- 6ec32e2: Add CubeViewDetailsTable
- cf601e7: Add CubeGeneralPanel
- 6f29230: Add CubeBatchActionTable
- b50fa4e: Add CubePagination
- 47ef56f: Add CubeSearchBarFilter (migrated from CosSearchBarFilter) with `.Item`
- 78f34e2: Add CubeLogConsole
- 814d8ab: Add CubeMessage
- 5e17d30: Add CubePercentagePieChart (migrated from CosPercentagePieChart)
- 15d8ef0: Add CubeBackButton (migrated from CosBackButton) with `.BarChart`, `.Details`, `.Divider` and `.Link`
- 0fc4c8b: Add CubeProgressBar and CubeResourceUsageBar
- 86afab5: Add CubeSideBar (migrated from CosSideBar) and the `ColoredCubeCosFullLogo` icon
- 6e064be: Add CubeContentSwitcher
- 15e7feb: Add CubeToastProvider and useCubeToast
- b6445d5: Add CubeColumnChart (migrated from CosColumnChart); its canvas colors follow the active theme
- cddf92d: Add CubeTableInput
- 972475e: Add CubeBasicTable
- ee7e015: Add CubeSearchBarGlobal (migrated from CosSearchBarGlobal) with `.Item`, in a regular and a category variant

## 0.2.0

### Minor Changes

- 7d28ab2: Add CubeTooltip
- ce98c2d: Add CubeStatus and CubeStatusReaction
- 9c450f4: Add CubeDropdown
- 0639a1e: Add CubeOverflowMenu

## 0.1.0

### Minor Changes

- f49817c: Add CubeToggle
- 1609833: Add CubeHyperlink
- a087da0: Add CubeRadioButton
- 12162ab: Add CubeTextarea
- e0326e1: Add CubeTag

## 0.0.2

### Patch Changes

- 237e959: Init
