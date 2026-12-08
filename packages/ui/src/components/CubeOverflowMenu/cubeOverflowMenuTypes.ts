import type { MouseEvent, ReactElement, ReactNode, Ref } from 'react'
import type {
  CubeTestIdProps,
  CubeTestKeyProps,
} from '@shared-types/test-id-types'

export type CubeOverflowMenuTriggerProps = {
  ref?: Ref<HTMLElement>
  onClick?: (e: MouseEvent<HTMLElement>) => void
} & CubeTestIdProps

export type CubeOverflowMenuProps = {
  /**
   * The element that toggles the menu. It receives a `ref` and an `onClick`;
   * its own `ref` and `onClick` are still called.
   */
  triggerElement: ReactElement<CubeOverflowMenuTriggerProps>
  /**
   * The menu content. It scrolls once the menu reaches its maximum height.
   */
  children: ReactNode
  /**
   * Content pinned below the scrolling list, after a divider, usually one
   * `CubeOverflowMenu.Item` (for example, "See all events").
   */
  footer?: ReactNode
} & CubeTestIdProps

export type CubeOverflowMenuItemProps = {
  title: string
  subText?: string
  /**
   * Marks the item as selected, which renders its title in semibold.
   * @default false
   */
  isSelected?: boolean
  /**
   * Greys the item out and ignores clicks.
   * @default false
   */
  disabled?: boolean
  /**
   * Called when the item is clicked; the menu then closes. An item without
   * `onClick` keeps the menu open, so a control inside it (such as a
   * `CubeToggle`) can be used again.
   */
  onClick?: () => void
  /**
   * Shown before the title, such as `CubeOverflowMenu.CheckMark` or an icon.
   * It inherits the item's text color, so an icon using `currentColor` greys
   * out with a disabled item.
   */
  leading?: ReactNode
  /**
   * Shown after the title, such as an action icon or a `CubeToggle` (which
   * needs its own `disabled` and `aria-label`). Several elements, in a
   * fragment, sit in a row.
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
