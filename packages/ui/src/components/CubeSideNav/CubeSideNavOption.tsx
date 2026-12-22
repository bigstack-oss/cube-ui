import { CubeSideNavRow } from './CubeSideNavRow'
import type {
  CubeSideNavOptionProps,
  CubeSideNavPickerProps,
  CubeSideNavSubOptionProps,
} from './cubeSideNavTypes'

/**
 * An area of the product: its icon, its name and, if there is something to
 * look at, a count.
 */
export const CubeSideNavOption = (props: CubeSideNavOptionProps) => {
  return <CubeSideNavRow variant="top" {...props} />
}

/**
 * A page inside a `CubeSideNav.Group`: no icon, with the label lined up with
 * the labels above it.
 */
export const CubeSideNavSubOption = (props: CubeSideNavSubOptionProps) => {
  return <CubeSideNavRow variant="sub" {...props} />
}

/**
 * The row that opens a list beside it. Use it as the `triggerElement` of a
 * `CubeOverflowMenu` with `placement="right-top"`.
 */
export const CubeSideNavPicker = (props: CubeSideNavPickerProps) => {
  return <CubeSideNavRow variant="picker" {...props} />
}
