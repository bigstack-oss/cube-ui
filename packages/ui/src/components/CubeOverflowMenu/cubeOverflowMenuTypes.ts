import type { MouseEvent, ReactElement, ReactNode, Ref } from 'react'
import type {
  CubeTestIdProps,
  CubeTestKeyProps,
} from '@shared-types/test-id-types'
import type { SvgComponent } from '../CubeIcon/cubeIconTypes'
import type { CubeToggleProps } from '../CubeToggle/CubeToggle'

export const cubeOverflowMenuItemTypes = [
  'plain',
  'menu-icon',
  'check-mark',
  'toggle',
  'trailing-icon',
  'custom-leading-element',
] as const

export type CubeOverflowMenuItemType =
  (typeof cubeOverflowMenuItemTypes)[number]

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

type ClickableItemProps = {
  /**
   * @default false
   */
  disabled?: boolean
  onClick?: () => void
  /**
   * Whether a click closes the menu.
   * @default false for `check-mark` and `toggle` items, true otherwise
   */
  closeOnClick?: boolean
}

/**
 * An item without a `type`: any content before and after the title, such as a
 * status icon, an action icon or a `CubeToggle`.
 */
export type ItemWithSlots = {
  type?: undefined
  /**
   * Shown before the title. It inherits the item's text color, so an icon
   * using `currentColor` greys out with a disabled item.
   */
  leading?: ReactNode
  /**
   * Shown after the title, aligned to the item's end. It inherits the item's
   * text color like `leading`. A `CubeToggle` here needs its own `disabled`
   * and `aria-label`.
   */
  trailing?: ReactNode
} & ClickableItemProps

export type PlainItem = {
  type: 'plain'
} & ClickableItemProps

export type ItemWithMenuIcon = {
  type: 'menu-icon'
  MenuIcon: SvgComponent
} & ClickableItemProps

export type ItemWithCheckMark = {
  type: 'check-mark'
  isChecked: boolean
} & ClickableItemProps

export type ItemWithToggle = {
  type: 'toggle'
} & Pick<CubeToggleProps, 'checked'> &
  Partial<Pick<CubeToggleProps, 'onCheckedChange'>> &
  ClickableItemProps

export type ItemWithTrailingIcon = {
  type: 'trailing-icon'
  TrailingIcon: SvgComponent
} & ClickableItemProps

export type ItemWithCustomLeadingElement = {
  type: 'custom-leading-element'
  element: ReactNode
} & ClickableItemProps

export type CubeOverflowMenuItemProps = {
  title: string
  /**
   * Marks the item as selected, which renders its title in semibold.
   * @default false
   */
  isSelected?: boolean
  /**
   * Renders the title in semibold, like `isSelected`.
   * @default false
   */
  boldTitle?: boolean
  subText?: string
} & (
  | ItemWithSlots
  | PlainItem
  | ItemWithMenuIcon
  | ItemWithCheckMark
  | ItemWithToggle
  | ItemWithTrailingIcon
  | ItemWithCustomLeadingElement
) &
  CubeTestKeyProps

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
