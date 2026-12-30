import type {
  AriaAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactElement,
  ReactNode,
  Ref,
} from 'react'
import type { FloatingPlacement } from '@internals/utils/floating/types'
import type {
  CubeTestIdProps,
  CubeTestKeyProps,
} from '@shared-types/test-id-types'

/**
 * The positions of the design's Popover: above or below the trigger, lined up
 * with its left or right edge, or beside it, lined up with its top or bottom
 * edge.
 */
export const cubeOverflowMenuPlacements = [
  'bottom-left',
  'bottom-right',
  'top-left',
  'top-right',
  'right-top',
  'right-bottom',
  'left-top',
  'left-bottom',
] as const satisfies readonly FloatingPlacement[]

export type CubeOverflowMenuPlacement =
  (typeof cubeOverflowMenuPlacements)[number]

export type CubeOverflowMenuTriggerProps = {
  id?: string
  ref?: Ref<HTMLElement>
  onClick?: (e: MouseEvent<HTMLElement>) => void
  onKeyDown?: (e: KeyboardEvent<HTMLElement>) => void
} & Pick<AriaAttributes, 'aria-haspopup' | 'aria-expanded' | 'aria-controls'> &
  CubeTestIdProps

export type CubeOverflowMenuProps = {
  /**
   * The button that opens the menu: a `<button>` with a name, such as a
   * `CubeButton`. It receives `ref`, `id`, `onClick`, `onKeyDown` and the
   * `aria-*` attributes that describe the menu, so a custom component must pass
   * them all to its `<button>`. Its own `id` is kept, and its own `ref`,
   * `onClick` and `onKeyDown` are still called.
   */
  triggerElement: ReactElement<CubeOverflowMenuTriggerProps>
  /**
   * The menu content, made of `CubeOverflowMenu` parts. It scrolls once the menu
   * reaches its maximum height. A menu cannot hold other controls, such as an
   * input: the arrow keys do not reach them. For a search field, use `search`.
   */
  children: ReactNode
  /**
   * A `CubeOverflowMenu.Search` field, pinned above the list. The menu does not
   * filter: the product decides which items to draw, in the browser or on a
   * server. With it, the menu opens with focus in the field. ArrowDown moves
   * from the field to the first item, ArrowUp to the last, and the arrows go
   * back to the field from the ends of the list. Escape clears a field that has
   * text, and closes the menu when it is empty. A menu without it behaves as
   * before.
   */
  search?: ReactNode
  /**
   * Makes every `CubeOverflowMenu.Group` an area that scrolls on its own once it
   * is taller than five items and a title (204px), with the area's title
   * scrolling along. The menu then holds no scroll of its own: it is as tall as
   * its areas, down to the room the window leaves, where the areas shrink. Put a
   * `CubeOverflowMenu.Divider` between the areas. Without it, one list scrolls
   * for all the groups.
   * @default false
   */
  scrollGroups?: boolean
  /**
   * Content pinned below the scrolling list, after a divider, usually one
   * `CubeOverflowMenu.Item` (for example, "See all events"). Use an item rather
   * than a button, which the arrow keys do not reach.
   */
  footer?: ReactNode
  /**
   * Where the menu opens. `bottom-left` and the other `top-` and `bottom-`
   * values open above or below the trigger, lined up with its left or right
   * edge. `right-top`, `right-bottom`, `left-top` and `left-bottom` open beside
   * it, lined up with its top or bottom edge: use them for a trigger in a
   * sidebar. A menu that does not fit opens on the other side, or lines up with
   * the other edge, where there is more room.
   * @default 'bottom-left'
   */
  placement?: CubeOverflowMenuPlacement
} & CubeTestIdProps

export type CubeOverflowMenuItemProps = {
  title: string
  subText?: string
  /**
   * Set it, to `true` or `false`, on an item that can be selected or switched:
   * screen readers then say whether it is checked. `true` also renders the
   * title in semibold. Leave it out for an action.
   */
  isSelected?: boolean
  /**
   * Greys the item out and ignores clicks. The arrow keys still reach it, so it
   * can be read.
   * @default false
   */
  disabled?: boolean
  /**
   * Called when the item is clicked, or run with Enter or Space. The menu
   * closes first and focus returns to the trigger, unless `closeOnClick` is
   * `false`. An item without `onClick` only shows information.
   */
  onClick?: () => void
  /**
   * Set to `false` to keep the menu open after a click, for an item that is
   * switched on and off in place.
   * @default true
   */
  closeOnClick?: boolean
  /**
   * Shown before the title, such as `CubeOverflowMenu.CheckMark` or an icon.
   * It inherits the item's text color, so an icon using `currentColor` greys
   * out with a disabled item. It is for show only: it cannot be clicked or
   * hovered, so a tooltip in it does not open, and screen readers skip it. Put
   * an explanation in `subText`.
   */
  leading?: ReactNode
  /**
   * Shown after the title, such as an action icon or a `CubeToggle`. Several
   * elements, in a fragment, sit in a row. It is for show only: it cannot be
   * clicked or hovered, so a tooltip in it does not open, and screen readers
   * skip it. Put an explanation in `subText`. For a toggle, the whole item is the
   * switch: set `isSelected`, `onClick` and `closeOnClick={false}`.
   */
  trailing?: ReactNode
} & CubeTestKeyProps

export type CubeOverflowMenuCheckMarkProps = {
  /**
   * Shows the check mark. Unchecked, it stays invisible but keeps its space,
   * so the titles line up.
   */
  checked: boolean
}

export type CubeOverflowMenuGroupProps = {
  /**
   * Shown above the items, and names them for screen readers.
   */
  title: string
  /**
   * The group's items.
   */
  children: ReactNode
}

export type CubeOverflowMenuTitleProps = {
  children: string
}

export type CubeOverflowMenuSkeletonProps = {
  /**
   * Adds a bar for the subtext.
   * @default false
   */
  hasSubText?: boolean
  /**
   * Adds a square before the title, for `leading` content.
   * @default false
   */
  hasLeading?: boolean
  /**
   * Adds a square after the title, for `trailing` content.
   * @default false
   */
  hasTrailing?: boolean
}

export type CubeOverflowMenuSearchProps = {
  /**
   * The field's name for screen readers, such as "Search projects". Also its
   * placeholder, unless `placeholder` is set.
   */
  label: string
  /** The text in the field. The product keeps it, as for any input. */
  value: string
  /** Called with the new text on every change, and with `''` for Escape. */
  onChange: (value: string) => void
  /** Shown while the field is empty. Defaults to `label`. */
  placeholder?: string
  /**
   * How many items the list shows now. It is announced to screen readers when
   * it changes ("3 results", "No results"). Leave it out when the product
   * cannot tell, and nothing is announced.
   */
  resultCount?: number
} & CubeTestIdProps
