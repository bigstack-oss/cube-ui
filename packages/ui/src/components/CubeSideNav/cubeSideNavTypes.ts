import type { HTMLAttributes, MouseEvent, PropsWithChildren, Ref } from 'react'
import type {
  CubeTestIdProps,
  CubeTestKeyProps,
} from '@shared-types/test-id-types'
import type { SvgComponent } from '../CubeIcon/cubeIconTypes'

export const cubeSideNavTones = ['light', 'dark'] as const

/**
 * `dark` is for a sidebar on the dark grey of the CMP Design System 2026,
 * `light` for one on white.
 */
export type CubeSideNavTone = (typeof cubeSideNavTones)[number]

export type CubeSideNavProps = PropsWithChildren<
  CubeTestIdProps & {
    /**
     * Names the navigation for screen readers, for example "Main".
     */
    'aria-label': string
    /**
     * @default 'light'
     */
    tone?: CubeSideNavTone
  }
>

/**
 * What every row of the navigation takes. A row is a link when it has an
 * `href` (so it can be opened in a new tab), and a button otherwise.
 */
type CubeSideNavRowProps = CubeTestKeyProps &
  Omit<HTMLAttributes<HTMLElement>, 'children' | 'className' | 'onClick'> & {
    label: string
    /**
     * Where the user is: this row is in the primary color, and a link is
     * marked `aria-current="page"`.
     * @default false
     */
    isCurrent?: boolean
    /**
     * Shown as a badge when not 0; above 999 it shows "999+".
     * Use a non-negative integer.
     * @default 0
     */
    notificationCount?: number
    href?: string
    /**
     * With an `href`, a plain click calls this instead of following the link,
     * so a router can navigate; a click with Ctrl, Cmd, Shift or Alt, or with
     * the middle button, still follows it, as the browser does.
     */
    onClick?: (event: MouseEvent<HTMLElement>) => void
    ref?: Ref<HTMLElement>
  }

/**
 * An area of the product, with its icon.
 */
export type CubeSideNavOptionProps = CubeSideNavRowProps & {
  Icon: SvgComponent
}

/**
 * A page inside a `CubeSideNav.Group`.
 */
export type CubeSideNavSubOptionProps = CubeSideNavRowProps

/**
 * The row that opens a list beside it, as the trigger of a `CubeOverflowMenu`
 * with `placement="right-top"`. Its label is what is chosen now.
 */
export type CubeSideNavPickerProps = Omit<
  CubeSideNavRowProps,
  'href' | 'notificationCount'
>

export type CubeSideNavGroupProps = PropsWithChildren<
  CubeTestKeyProps & {
    label: string
    Icon: SvgComponent
    /**
     * The user is in one of the group's pages, so the group is in the primary
     * color.
     * @default false
     */
    isCurrent?: boolean
    /**
     * Controls whether the group is open. Pass it with `onExpandedChange`.
     */
    isExpanded?: boolean
    /**
     * Whether the group starts open, when `isExpanded` is not set.
     * @default false
     */
    defaultExpanded?: boolean
    onExpandedChange?: (isExpanded: boolean) => void
  }
>

export type CubeSideNavFlyoutProps = PropsWithChildren<
  CubeTestKeyProps & {
    label: string
    /**
     * The user is in one of the flyout's pages.
     * @default false
     */
    isCurrent?: boolean
    /**
     * Shown as a badge when not 0; above 999 it shows "999+".
     * Use a non-negative integer.
     * @default 0
     */
    notificationCount?: number
  }
>

export type CubeSideNavFlyoutItemProps = CubeTestKeyProps & {
  label: string
  /**
   * @default false
   */
  isCurrent?: boolean
  href?: string
  /**
   * Called when the item is chosen. With an `href`, a plain click calls this
   * instead of following the link.
   */
  onClick?: (event: MouseEvent<HTMLElement>) => void
}
